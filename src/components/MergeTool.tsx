"use client";

import { ArrowDown, ArrowUp, Download, FileText, Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button, Dropzone, Notice, Toggle } from "@/components/ui";
import { site } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { downloadPdf, formatBytes, isPdf } from "@/lib/files";
import { describePdfError } from "@/lib/pdfEngine";
import { countPages, mergedFilename, mergePdfs } from "@/lib/pdfMerger";

interface MergeItem {
  id: string;
  file: File;
  pages: number | null;
  error?: string;
}

export function MergeTool({ onDownloaded }: { onDownloaded: () => void }) {
  const [items, setItems] = useState<MergeItem[]>([]);
  const [strip, setStrip] = useState(true);
  const [progress, setProgress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);

  async function addFiles(files: File[]) {
    setSaved(null);
    const pdfs = files.filter(isPdf);
    setError(pdfs.length < files.length ? "Only PDF files can be merged. Other files were skipped." : null);
    const added: MergeItem[] = pdfs.map((file) => ({ id: crypto.randomUUID(), file, pages: null }));
    setItems((prev) => [...prev, ...added]);
    for (const { id, file } of added) {
      const result = await countPages(file).then(
        (pages) => ({ pages }),
        (err) => ({ error: describePdfError(err) }),
      );
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...result } : item)));
    }
  }

  function move(index: number, by: -1 | 1) {
    setSaved(null);
    setItems((prev) => {
      const next = [...prev];
      [next[index], next[index + by]] = [next[index + by], next[index]];
      return next;
    });
  }

  function remove(id: string) {
    setSaved(null);
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  async function merge() {
    setError(null);
    setSaved(null);
    setProgress("Merging…");
    try {
      const bytes = await mergePdfs(
        items.map((item) => item.file),
        { stripMetadata: strip, onProgress: (done, total) => setProgress(`Merging ${done} of ${total}…`) },
      );
      const name = mergedFilename();
      downloadPdf(bytes, name);
      setSaved(name);
      trackEvent("pdf_merged_downloaded");
      onDownloaded();
    } catch (err) {
      setError(describePdfError(err));
    } finally {
      setProgress(null);
    }
  }

  const busy = progress !== null;
  const blocked = items.some((item) => item.error);
  const counting = items.some((item) => item.pages === null && !item.error);
  const totalPages = items.reduce((sum, item) => sum + (item.pages ?? 0), 0);

  return (
    <div className="space-y-5">
      <Dropzone
        multiple
        compact={items.length > 0}
        busy={busy}
        title={items.length ? "Add more PDFs" : "Drop your PDFs here"}
        hint={`Files stay on your device. Up to ${site.recommendedFileSizeMb} MB each works best.`}
        onFiles={addFiles}
      />

      {error && <Notice tone="error">{error}</Notice>}

      {items.length > 0 && (
        <>
          <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200">
            {items.map((item, i) => (
              <li key={item.id} className="flex items-center gap-3 p-3">
                <FileText className="size-5 shrink-0 text-brand-600" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900" title={item.file.name}>
                    {item.file.name}
                  </p>
                  <p className={`text-xs ${item.error ? "text-red-700" : "text-slate-600"}`}>
                    {item.error ??
                      `${item.pages === null ? "Reading…" : `${item.pages} ${item.pages === 1 ? "page" : "pages"}`} · ${formatBytes(item.file.size)}`}
                  </p>
                </div>
                <div className="flex shrink-0 text-slate-600">
                  <IconButton label={`Move ${item.file.name} up`} disabled={busy || i === 0} onClick={() => move(i, -1)}>
                    <ArrowUp className="size-4" aria-hidden />
                  </IconButton>
                  <IconButton
                    label={`Move ${item.file.name} down`}
                    disabled={busy || i === items.length - 1}
                    onClick={() => move(i, 1)}
                  >
                    <ArrowDown className="size-4" aria-hidden />
                  </IconButton>
                  <IconButton label={`Remove ${item.file.name}`} disabled={busy} onClick={() => remove(item.id)}>
                    <Trash2 className="size-4" aria-hidden />
                  </IconButton>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Toggle checked={strip} onChange={setStrip} label="Strip PDF metadata on merge" hint="Removes title, author and software details." />
            <Button variant="accent" disabled={busy || blocked || counting || items.length < 2} onClick={merge}>
              {busy ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Download className="size-4" aria-hidden />}
              {progress ?? "Merge & download"}
            </Button>
          </div>

          {blocked && <Notice>Remove the files that couldn&apos;t be read to continue.</Notice>}
          {items.length === 1 && !blocked && <Notice>Add at least one more PDF to merge.</Notice>}
          {saved && (
            <Notice>
              Saved {totalPages} pages as <strong>{saved}</strong>. Check the file before you share it.
            </Notice>
          )}
        </>
      )}
    </div>
  );
}

function IconButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="rounded p-2 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30"
    >
      {children}
    </button>
  );
}
