import {
  PDFArray,
  PDFDict,
  PDFName,
  PDFRawStream,
  type PDFDocument,
  type PDFPage,
  decodePDFRawStream,
} from "pdf-lib";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { stripMetadata } from "./pdfMetadata";

/** Rectangle in fractions (0-1) of the displayed page, origin top-left. */
export interface NormRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface RedactionBox extends NormRect {
  id: string;
  page: number;
}

export interface RedactOptions {
  /** Rasterize every page. When false, only pages with boxes are rasterized. */
  flattenAll: boolean;
  stripMetadata: boolean;
  onProgress?: (done: number, total: number) => void;
}

const EXPORT_SCALE = 2;
/** iOS Safari refuses canvases above ~16.7M pixels. */
const MAX_PIXELS = 16_000_000;
const JPEG_QUALITY = 0.92;

async function rasterizePage(doc: PDFDocumentProxy, pageNumber: number, boxes: NormRect[]) {
  const page = await doc.getPage(pageNumber);
  const base = page.getViewport({ scale: 1 });
  const scale = Math.min(EXPORT_SCALE, Math.sqrt(MAX_PIXELS / (base.width * base.height)));
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  try {
    await page.render({ canvas, viewport }).promise;

    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not available in this browser.");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    ctx.filter = "none";
    ctx.fillStyle = "#000000";
    for (const box of boxes) {
      // Round outwards so no partially covered pixel survives at the edges.
      const left = Math.floor(box.x * viewport.width);
      const top = Math.floor(box.y * viewport.height);
      const right = Math.ceil((box.x + box.w) * viewport.width);
      const bottom = Math.ceil((box.y + box.h) * viewport.height);
      ctx.fillRect(left, top, right - left, bottom - top);
    }

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY));
    if (!blob) throw new Error(`Page ${pageNumber} could not be converted to an image.`);
    return { bytes: await blob.arrayBuffer(), width: base.width, height: base.height };
  } finally {
    // Release canvas memory immediately; long documents run out otherwise.
    canvas.width = canvas.height = 0;
    page.cleanup();
  }
}

function pageContentText(page: PDFPage): string | null {
  const contents = page.node.Contents();
  if (!contents) return "";
  const streams = contents instanceof PDFArray ? contents.asArray().map((ref) => page.doc.context.lookup(ref)) : [contents];
  let text = "";
  for (const stream of streams) {
    if (!(stream instanceof PDFRawStream)) return null;
    try {
      for (const byte of decodePDFRawStream(stream).decode()) text += String.fromCharCode(byte);
    } catch {
      return null;
    }
    text += "\n";
  }
  return text;
}

/**
 * Prepares an untouched page for copying next to redacted ones. Links and shared
 * resource lists can point at a redacted page's original content, and copyPages()
 * would carry that content along. Returns false if the page can't be isolated.
 */
function isolatePage(page: PDFPage): boolean {
  const annots = page.node.Annots();
  for (let i = 0; i < (annots?.size() ?? 0); i++) {
    const annot = annots!.lookup(i);
    if (!(annot instanceof PDFDict) || annot.lookup(PDFName.of("Subtype")) !== PDFName.of("Link")) return false;
  }
  for (const key of ["Annots", "AA", "B", "PieceInfo", "Metadata", "Thumb"]) page.node.delete(PDFName.of(key));

  const resources = page.node.Resources();
  const xObjects = resources?.lookup(PDFName.of("XObject"));
  if (!resources || !(xObjects instanceof PDFDict)) return true;

  const content = pageContentText(page);
  if (content === null) return false;
  const used = new Set(content.match(/\/[^\s/<>[\](){}%]+/g));
  const ownXObjects = xObjects.clone();
  for (const name of xObjects.keys()) if (!used.has(name.asString())) ownXObjects.delete(name);
  const ownResources = resources.clone();
  ownResources.set(PDFName.of("XObject"), ownXObjects);
  page.node.set(PDFName.of("Resources"), ownResources);
  return true;
}

async function keepOriginalInfo(source: PDFDocumentProxy, output: PDFDocument) {
  const info = (await source.getMetadata()).info as Record<string, unknown>;
  const text = (key: string) => (typeof info[key] === "string" ? (info[key] as string) : "");
  output.setTitle(text("Title"));
  output.setAuthor(text("Author"));
  output.setSubject(text("Subject"));
  if (text("Keywords")) output.setKeywords([text("Keywords")]);
  output.setCreator(text("Creator"));
  output.setProducer(text("Producer"));
}

/**
 * Builds a brand-new PDF. Rasterized pages contain a single image in which the
 * redacted pixels are black, so the original text and vectors no longer exist.
 */
export async function redactPdf(
  file: Blob,
  doc: PDFDocumentProxy,
  boxes: RedactionBox[],
  options: RedactOptions,
): Promise<Uint8Array> {
  const { PDFDocument } = await import("pdf-lib");
  const output = await PDFDocument.create({ updateMetadata: false });

  const redactedPages = new Set(boxes.map((b) => b.page));
  const source = options.flattenAll
    ? null
    : await PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false });
  const copied = new Map<number, PDFPage>();
  if (source) {
    const indices = source
      .getPages()
      .map((page, index) => ({ page, index }))
      .filter(({ page, index }) => !redactedPages.has(index + 1) && (redactedPages.size === 0 || isolatePage(page)))
      .map(({ index }) => index);
    (await output.copyPages(source, indices)).forEach((page, i) => copied.set(indices[i] + 1, page));
  }

  for (let n = 1; n <= doc.numPages; n++) {
    const copy = copied.get(n);
    if (copy) {
      output.addPage(copy);
    } else {
      const image = await rasterizePage(doc, n, boxes.filter((b) => b.page === n));
      const page = output.addPage([image.width, image.height]);
      page.drawImage(await output.embedJpg(image.bytes), { x: 0, y: 0, width: image.width, height: image.height });
    }
    options.onProgress?.(n, doc.numPages);
  }

  if (options.stripMetadata) stripMetadata(output);
  else await keepOriginalInfo(doc, output);
  return output.save();
}

export function redactedFilename(original: string) {
  return `${original.replace(/\.pdf$/i, "")}_redacted.pdf`;
}
