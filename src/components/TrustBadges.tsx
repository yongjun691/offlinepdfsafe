"use client";

import { CloudOff, Plane } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { prepareOffline } from "@/lib/offline";

const BADGES: { id: string; icon: typeof Plane; label: string; body: ReactNode }[] = [
  {
    id: "offline",
    icon: Plane,
    label: "Works Offline (Try Airplane Mode)",
    body: "Let this page finish loading, then turn on airplane mode. You can still open, redact, merge and download PDFs.",
  },
  {
    id: "network",
    icon: CloudOff,
    label: "0 KB PDF Uploaded",
    body: (
      <>
        <p>
          Your PDF files never leave your browser (0 KB file upload). Optional site analytics or ads load separately according to your
          cookie preferences.
        </p>
        <strong className="mt-3 block font-semibold text-slate-900">Check it yourself</strong>
        <ol className="mt-1 list-decimal space-y-1 pl-4">
          <li>Press F12 (Mac: Cmd + Option + I) and open the Network tab.</li>
          <li>Clear the list, then redact or merge a PDF here.</li>
          <li>Look through the requests. None of them sends your file.</li>
        </ol>
      </>
    ),
  },
];

export function TrustBadges() {
  const [open, setOpen] = useState<string | null>(null);
  const [offlineReady, setOfflineReady] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    void prepareOffline().then(setOfflineReady);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = BADGES.find((b) => b.id === open);

  return (
    <div ref={root} data-offline-ready={offlineReady} className="relative mt-6 flex flex-wrap justify-center gap-3">
      {BADGES.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          type="button"
          aria-expanded={open === id}
          aria-controls="badge-help"
          onClick={() => setOpen(open === id ? null : id)}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800 hover:border-emerald-400"
        >
          <Icon className="size-4" aria-hidden />
          {label}
        </button>
      ))}
      <div id="badge-help" role="status" className="absolute top-full z-20 mt-2 w-full max-w-sm">
        {active && (
          <div className="rounded-lg border border-slate-200 bg-white p-4 text-left text-sm text-slate-600 shadow-lg">
            {active.id === "offline" && offlineReady ? (
              <strong className="mb-1 block font-semibold text-emerald-800">Ready. You can disconnect now.</strong>
            ) : null}
            {active.body}
          </div>
        )}
      </div>
    </div>
  );
}
