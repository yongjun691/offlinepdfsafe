"use client";

import { ChevronLeft, ChevronRight, Download, Eraser, FlaskConical, Loader2, ScanSearch, Undo2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PageCanvas } from "@/components/PageCanvas";
import { Button, Dropzone, Notice, Toggle } from "@/components/ui";
import { site } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { downloadPdf, formatBytes, isPdf } from "@/lib/files";
import { describePdfError, openPdf, type OpenedPdf } from "@/lib/pdfEngine";
import { redactedFilename, redactPdf, type NormRect, type RedactionBox } from "@/lib/pdfRedactor";
import { detectPii, type PiiScan } from "@/lib/piiDetector";
import { PII_LABELS, type PiiType } from "@/lib/piiPatterns";
import { createSampleStatement } from "@/lib/samplePdf";

function Caution({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-slate-600 ${className}`}>
      Auto-detect uses pattern matching and may miss scanned/image text or non-standard formats. Always inspect the final PDF before
      sharing.
    </p>
  );
}

function covers(outer: NormRect, inner: NormRect) {
  const e = 0.001;
  return (
    outer.x <= inner.x + e &&
    outer.y <= inner.y + e &&
    outer.x + outer.w >= inner.x + inner.w - e &&
    outer.y + outer.h >= inner.y + inner.h - e
  );
}

function pageList(pages: number[]) {
  const shown = pages.slice(0, 8).join(", ");
  return `${pages.length === 1 ? "Page" : "Pages"} ${shown}${pages.length > 8 ? ` and ${pages.length - 8} more` : ""}`;
}

function summarize(scan: PiiScan, added: number) {
  const counts = new Map<PiiType, number>();
  scan.hits.forEach((hit) => counts.set(hit.type, (counts.get(hit.type) ?? 0) + 1));
  const parts = [...counts].map(([type, count]) => `${PII_LABELS[type]}: ${count}`);
  const found = parts.length
    ? `${added ? "Found and covered" : "Already covered"}: ${parts.join(", ")}. Review every page, because names, addresses and shorter numbers are not detected.`
    : "No SSNs, emails, phone numbers or 12-16 digit numbers found. Review every page and cover anything private by hand.";
  const scans = scan.pagesWithoutText.length
    ? ` ${pageList(scan.pagesWithoutText)} had no readable text and may be scanned. Check by eye.`
    : "";
  return found + scans;
}

export function RedactTool({ onDownloaded }: { onDownloaded: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [pdf, setPdf] = useState<OpenedPdf | null>(null);
  const [opening, setOpening] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [boxes, setBoxes] = useState<RedactionBox[]>([]);
  const [history, setHistory] = useState<RedactionBox[][]>([]);
  const [flatten, setFlatten] = useState(true);
  const [strip, setStrip] = useState(true);
  const [progress, setProgress] = useState<{ kind: "scan" | "export"; text: string } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const openPdfRef = useRef<OpenedPdf | null>(null);

  useEffect(() => () => openPdfRef.current?.close(), []);

  function change(next: RedactionBox[]) {
    setHistory((prev) => [...prev, boxes]);
    setBoxes(next);
  }

  function reset() {
    openPdfRef.current?.close();
    openPdfRef.current = null;
    setPdf(null);
    setFile(null);
    setBoxes([]);
    setHistory([]);
    setPageNumber(1);
    setNotice(null);
    setError(null);
  }

  /** Resolves to true when the file was opened. */
  async function open([next]: File[]): Promise<boolean> {
    reset();
    if (!isPdf(next)) {
      setError("Please choose a PDF file.");
      return false;
    }
    setOpening(true);
    try {
      const opened = await openPdf(next);
      openPdfRef.current = opened;
      setPdf(opened);
      setFile(next);
      if (next.size > site.recommendedFileSizeMb * 1024 * 1024) {
        setNotice(`This file is over ${site.recommendedFileSizeMb} MB. It may be slow or run out of memory on some devices.`);
      }
      return true;
    } catch (err) {
      setError(describePdfError(err));
      return false;
    } finally {
      setOpening(false);
    }
  }

  async function openSample() {
    setOpening(true);
    try {
      if (!(await open([await createSampleStatement()]))) return;
      setNotice("This is a made-up statement. Click Auto-Detect PII to cover the SSN, account number, email and phone number.");
      trackEvent("sample_pdf_loaded");
    } catch (err) {
      setError(describePdfError(err));
      setOpening(false);
    }
  }

  async function autoDetect() {
    if (!pdf) return;
    setError(null);
    setNotice(null);
    setProgress({ kind: "scan", text: "Scanning…" });
    try {
      const scan = await detectPii(pdf.doc, (done, total) => setProgress({ kind: "scan", text: `Scanning ${done} of ${total}…` }));
      const added: RedactionBox[] = [];
      for (const hit of scan.hits) {
        if ([...boxes, ...added].some((b) => b.page === hit.page && covers(b, hit.rect))) continue;
        added.push({ ...hit.rect, id: crypto.randomUUID(), page: hit.page });
      }
      if (added.length) {
        change([...boxes, ...added]);
        if (!added.some((b) => b.page === pageNumber)) setPageNumber(added[0].page);
      }
      setNotice(summarize(scan, added.length));
    } catch (err) {
      setError(describePdfError(err));
    } finally {
      setProgress(null);
    }
  }

  async function exportPdf() {
    if (!pdf || !file) return;
    setError(null);
    setNotice(null);
    setProgress({ kind: "export", text: "Preparing…" });
    try {
      const bytes = await redactPdf(file, pdf.doc, boxes, {
        flattenAll: flatten,
        stripMetadata: strip,
        onProgress: (done, total) => setProgress({ kind: "export", text: `Processing ${done} of ${total}…` }),
      });
      const name = redactedFilename(file.name);
      downloadPdf(bytes, name);
      setNotice(`Saved as ${name}. Open it and check every page before you share it.`);
      trackEvent("pdf_redacted_downloaded");
      onDownloaded();
    } catch (err) {
      setError(describePdfError(err));
    } finally {
      setProgress(null);
    }
  }

  if (!pdf || !file) {
    return (
      <div className="space-y-4">
        <Dropzone
          busy={opening}
          title="Drop your PDF here"
          hint={`It stays on your device. Up to ${site.recommendedFileSizeMb} MB works best.`}
          onFiles={open}
        />
        <div className="text-center">
          <Button disabled={opening} onClick={openSample} className="max-w-full whitespace-normal">
            <FlaskConical className="size-4 shrink-0 text-emerald-600" aria-hidden />
            Try with Sample Bank Statement (Fake Data)
          </Button>
        </div>
        {error && <Notice tone="error">{error}</Notice>}
      </div>
    );
  }

  const busy = progress !== null;
  const pageCount = pdf.doc.numPages;
  const pageBoxes = boxes.filter((b) => b.page === pageNumber);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <p className="min-w-0 truncate text-sm">
          <span className="font-semibold text-slate-900">{file.name}</span>{" "}
          <span className="text-slate-600">{formatBytes(file.size)}</span>
        </p>
        <Button disabled={busy} onClick={reset}>
          Close file
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" disabled={busy} onClick={autoDetect}>
          {progress?.kind === "scan" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <ScanSearch className="size-4" aria-hidden />}
          {progress?.kind === "scan" ? progress.text : "Auto-Detect PII"}
        </Button>
        <Button
          disabled={busy || history.length === 0}
          onClick={() => {
            setBoxes(history[history.length - 1]);
            setHistory(history.slice(0, -1));
          }}
        >
          <Undo2 className="size-4" aria-hidden />
          Undo
        </Button>
        <Button disabled={busy || pageBoxes.length === 0} onClick={() => change(boxes.filter((b) => b.page !== pageNumber))}>
          <Eraser className="size-4" aria-hidden />
          Clear page
        </Button>
        <div className="flex w-full items-center justify-center gap-2 sm:ml-auto sm:w-auto">
          <Button aria-label="Previous page" disabled={pageNumber <= 1} onClick={() => setPageNumber(pageNumber - 1)}>
            <ChevronLeft className="size-4" aria-hidden />
          </Button>
          <span className="min-w-24 text-center text-sm tabular-nums">
            Page {pageNumber} of {pageCount}
          </span>
          <Button aria-label="Next page" disabled={pageNumber >= pageCount} onClick={() => setPageNumber(pageNumber + 1)}>
            <ChevronRight className="size-4" aria-hidden />
          </Button>
        </div>
      </div>

      <Caution />

      {error && <Notice tone="error">{error}</Notice>}
      {notice && <Notice>{notice}</Notice>}

      <div className="rounded-lg bg-slate-100 p-4 sm:p-6">
        <PageCanvas
          doc={pdf.doc}
          pageNumber={pageNumber}
          boxes={pageBoxes}
          disabled={busy}
          onAdd={(rect) => change([...boxes, { ...rect, id: crypto.randomUUID(), page: pageNumber }])}
          onRemove={(id) => change(boxes.filter((b) => b.id !== id))}
          onError={(err) => setError(describePdfError(err))}
        />
      </div>
      <p className="text-center text-sm text-slate-600">
        Drag to cover an area. Click a box to remove it. {pageBoxes.length} on this page, {boxes.length} in total.
      </p>

      <div className="flex flex-col gap-5 border-t border-slate-200 pt-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-4">
          <Toggle
            checked={flatten}
            onChange={setFlatten}
            label="Flatten all pages (Permanently destroy hidden text)"
            hint={
              flatten
                ? "Every page becomes an image with no text layer."
                : "Only pages with boxes are flattened. Other pages keep their text, including any hidden text."
            }
          />
          <Toggle checked={strip} onChange={setStrip} label="Strip all PDF metadata" hint="Removes title, author, dates and software details." />
        </div>
        <div className="flex flex-col gap-2 lg:max-w-sm">
        <Button variant="accent" className="px-5 py-3" disabled={busy} onClick={exportPdf}>
          {progress?.kind === "export" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Download className="size-4" aria-hidden />}
          {progress?.kind === "export" ? progress.text : boxes.length ? "Redact & download" : "Sanitize & download"}
        </Button>
        <Caution />
        </div>
      </div>
    </div>
  );
}
