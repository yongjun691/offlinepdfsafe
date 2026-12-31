// Browser-only loader for PDF.js. Import this from client components only;
// pdfjs-dist itself is loaded with a dynamic import so it never runs during SSR.
import type { PDFDocumentLoadingTask, PDFDocumentProxy, PDFWorker } from "pdfjs-dist";

type PdfJs = typeof import("pdfjs-dist");

let enginePromise: Promise<{ pdfjs: PdfJs; worker: PDFWorker }> | null = null;

export function loadEngine() {
  enginePromise ??= (async () => {
    const pdfjs = await import("pdfjs-dist");
    // _headers caches this file for a year, so the version keeps upgrades from
    // pairing a new library with an old cached worker.
    pdfjs.GlobalWorkerOptions.workerSrc = `/pdf.worker.min.mjs?v=${pdfjs.version}`;
    // Start the worker right away so the tool keeps working if the network drops.
    const worker = new pdfjs.PDFWorker();
    await worker.promise;
    return { pdfjs, worker };
  })().catch((err) => {
    enginePromise = null;
    throw err;
  });
  return enginePromise;
}

export interface OpenedPdf {
  doc: PDFDocumentProxy;
  close: () => void;
}

export async function openPdf(file: Blob): Promise<OpenedPdf> {
  const { pdfjs, worker } = await loadEngine();
  const task: PDFDocumentLoadingTask = pdfjs.getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    worker,
    cMapUrl: "/pdfjs/cmaps/",
    standardFontDataUrl: "/pdfjs/standard_fonts/",
    wasmUrl: "/pdfjs/wasm/",
    iccUrl: "/pdfjs/iccs/",
  });
  const close = () => void task.destroy().catch(() => {});
  try {
    return { doc: await task.promise, close };
  } catch (err) {
    close();
    throw err;
  }
}

export function describePdfError(err: unknown): string {
  const name = err instanceof Error ? err.name : "";
  const message = err instanceof Error ? err.message : String(err);
  if (name === "PasswordException" || /encrypted/i.test(message)) {
    return "This PDF is password-protected. Remove the password first, then try again.";
  }
  if (name === "InvalidPDFException" || /No PDF header|Failed to parse/i.test(message)) {
    return "This file doesn't look like a valid PDF. It may be damaged.";
  }
  if (name === "TypeError" || /worker/i.test(message)) {
    return "The PDF engine could not run. Update your browser to the latest version and reload the page.";
  }
  return `Something went wrong while processing this PDF. ${message}`;
}
