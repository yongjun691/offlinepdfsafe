import { stripMetadata } from "./pdfMetadata";

export async function countPages(file: Blob): Promise<number> {
  const { PDFDocument } = await import("pdf-lib");
  const doc = await PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false });
  return doc.getPageCount();
}

export interface MergeOptions {
  stripMetadata: boolean;
  onProgress?: (done: number, total: number) => void;
}

/** Merges PDFs in order with copyPages(), so text and vectors keep full quality. */
export async function mergePdfs(files: Blob[], options: MergeOptions): Promise<Uint8Array> {
  const { PDFDocument } = await import("pdf-lib");
  const merged = await PDFDocument.create({ updateMetadata: false });

  for (const [index, file] of files.entries()) {
    const source = await PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false });
    const pages = await merged.copyPages(source, source.getPageIndices());
    pages.forEach((page) => merged.addPage(page));
    if (index === 0 && !options.stripMetadata) {
      merged.setTitle(source.getTitle() ?? "");
      merged.setAuthor(source.getAuthor() ?? "");
      merged.setSubject(source.getSubject() ?? "");
    }
    options.onProgress?.(index + 1, files.length);
  }

  if (options.stripMetadata) stripMetadata(merged);
  return merged.save();
}

export function mergedFilename(now = new Date()) {
  const p = (n: number) => String(n).padStart(2, "0");
  const date = `${now.getFullYear()}${p(now.getMonth() + 1)}${p(now.getDate())}`;
  return `merged_${date}_${p(now.getHours())}${p(now.getMinutes())}${p(now.getSeconds())}.pdf`;
}
