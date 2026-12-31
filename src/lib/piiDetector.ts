import type { PDFDocumentProxy, PDFPageProxy, PageViewport } from "pdfjs-dist";
import type { TextItem } from "pdfjs-dist/types/src/display/api";
import type { NormRect } from "./pdfRedactor";
import { findPii, type PiiType } from "./piiPatterns";

export interface PiiHit {
  page: number;
  type: PiiType;
  rect: NormRect;
}

export interface PiiScan {
  hits: PiiHit[];
  /** Pages without any selectable text (usually scans) that need a manual check. */
  pagesWithoutText: number[];
}

interface Char {
  item: TextItem | null;
  index: number;
}

let measureCtx: CanvasRenderingContext2D | null = null;

/** Fraction of the item's width used by its first `count` characters. */
function widthFraction(item: TextItem, count: number, fontFamily: string) {
  if (count <= 0) return 0;
  if (count >= item.str.length) return 1;
  measureCtx ??= document.createElement("canvas").getContext("2d");
  if (!measureCtx) return count / item.str.length;
  measureCtx.font = `100px ${fontFamily}`;
  const total = measureCtx.measureText(item.str).width;
  return total ? measureCtx.measureText(item.str.slice(0, count)).width / total : count / item.str.length;
}

function toNormRect(points: number[][], viewport: PageViewport): NormRect {
  const xs: number[] = [];
  const ys: number[] = [];
  for (const [px, py] of points) {
    const [x, y] = viewport.convertToViewportPoint(px, py);
    xs.push(x / viewport.width);
    ys.push(y / viewport.height);
  }
  const clamp = (n: number) => Math.min(1, Math.max(0, n));
  const x = clamp(Math.min(...xs));
  const y = clamp(Math.min(...ys));
  return { x, y, w: clamp(Math.max(...xs)) - x, h: clamp(Math.max(...ys)) - y };
}

/** Box around characters [from, to) of an item, in any text or page rotation. */
function itemRect(item: TextItem, from: number, to: number, family: string, viewport: PageViewport) {
  const [a, b, c, d, e, f] = item.transform as number[];
  const alongLen = Math.hypot(a, b) || 1;
  const size = Math.hypot(c, d) || alongLen;
  const along = [a / alongLen, b / alongLen];
  const up = [c / size, d / size];
  // Character positions are estimated from a fallback font, so pad sideways:
  // covering slightly too much is safe, covering too little is not.
  const pad = size * 0.3;
  const x0 = item.width * widthFraction(item, from, family) - pad;
  const x1 = item.width * widthFraction(item, to, family) + pad;
  const corner = (x: number, y: number) => [e + along[0] * x + up[0] * y, f + along[1] * x + up[1] * y];
  const lo = -size * 0.28;
  const hi = size * 1.0;
  return toNormRect([corner(x0, lo), corner(x1, lo), corner(x0, hi), corner(x1, hi)], viewport);
}

/** PDFs often split one number into several items; cover them with a single box. */
function union(rects: NormRect[]): NormRect {
  const x = Math.min(...rects.map((r) => r.x));
  const y = Math.min(...rects.map((r) => r.y));
  return {
    x,
    y,
    w: Math.max(...rects.map((r) => r.x + r.w)) - x,
    h: Math.max(...rects.map((r) => r.y + r.h)) - y,
  };
}

/** True when `next` continues the same visual line right after `prev`. */
function relation(prev: TextItem, next: TextItem): "joined" | "spaced" | "separate" {
  const [a, b, c, d, e, f] = prev.transform as number[];
  const len = Math.hypot(a, b) || 1;
  const size = Math.hypot(c, d) || len;
  const dx = next.transform[4] - e;
  const dy = next.transform[5] - f;
  const forward = (dx * a + dy * b) / len - prev.width;
  const sideways = Math.abs((-dx * b + dy * a) / len);
  if (sideways > size * 0.3 || forward < -size * 0.5 || forward > size * 1.5) return "separate";
  return forward > size * 0.15 ? "spaced" : "joined";
}

async function scanPage(page: PDFPageProxy, pageNumber: number): Promise<{ hits: PiiHit[]; hasText: boolean }> {
  const viewport = page.getViewport({ scale: 1 });
  const [content, annotations] = await Promise.all([page.getTextContent(), page.getAnnotations()]);
  const items = content.items.filter((i): i is TextItem => "str" in i && i.str.length > 0);

  let text = "";
  const chars: Char[] = [];
  const push = (str: string, item: TextItem | null) => {
    for (let i = 0; i < str.length; i++) chars.push({ item, index: i });
    text += str;
  };
  items.forEach((item, i) => {
    if (i > 0) {
      const rel = relation(items[i - 1], item);
      if (rel === "separate") push("\n", null);
      else if (rel === "spaced" && !/\s$/.test(text) && !/^\s/.test(item.str)) push(" ", null);
    }
    push(item.str, item);
  });

  const hits: PiiHit[] = [];
  for (const match of findPii(text)) {
    const spans = new Map<TextItem, [number, number]>();
    for (const { item, index } of chars.slice(match.start, match.end)) {
      if (!item) continue;
      const span = spans.get(item);
      if (span) span[1] = index + 1;
      else spans.set(item, [index, index + 1]);
    }
    const rects = [...spans].map(([item, [from, to]]) =>
      itemRect(item, from, to, content.styles[item.fontName]?.fontFamily ?? "sans-serif", viewport),
    );
    hits.push({ page: pageNumber, type: match.type, rect: union(rects) });
  }

  // Filled-in form fields are drawn on the page but are not part of the text content.
  for (const annotation of annotations) {
    const value = [annotation.fieldValue, annotation.contentsObj?.str].filter((v) => typeof v === "string").join("\n");
    const match = value && findPii(value)[0];
    if (!match) continue;
    const [x1, y1, x2, y2] = annotation.rect;
    hits.push({
      page: pageNumber,
      type: match.type,
      rect: toNormRect([[x1, y1], [x2, y2], [x1, y2], [x2, y1]], viewport),
    });
  }

  return { hits, hasText: items.some((i) => i.str.trim()) };
}

export async function detectPii(doc: PDFDocumentProxy, onProgress?: (done: number, total: number) => void): Promise<PiiScan> {
  const scan: PiiScan = { hits: [], pagesWithoutText: [] };
  for (let n = 1; n <= doc.numPages; n++) {
    const { hits, hasText } = await scanPage(await doc.getPage(n), n);
    scan.hits.push(...hits);
    if (!hasText) scan.pagesWithoutText.push(n);
    onProgress?.(n, doc.numPages);
  }
  return scan;
}
