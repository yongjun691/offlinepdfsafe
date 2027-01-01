"use client";

import { Combine, SquareDashedMousePointer } from "lucide-react";
import { useEffect, useState } from "react";
import { MergeTool } from "@/components/MergeTool";
import { PartnerCard } from "@/components/PartnerCard";
import { RedactTool } from "@/components/RedactTool";
import { ShareLink } from "@/components/ShareLink";
import { SisterDownloadLink } from "@/components/SisterLink";
import type { ToolTab } from "@/config/pages";
import { hasAffiliate } from "@/lib/monetization";
import { prepareOffline } from "@/lib/offline";

const TABS: { id: ToolTab; label: string; icon: typeof Combine }[] = [
  { id: "redact", label: "Redact & Sanitize", icon: SquareDashedMousePointer },
  { id: "merge", label: "Merge PDFs", icon: Combine },
];

export function PdfTool({ defaultTab }: { defaultTab: ToolTab }) {
  const [tab, setTab] = useState<ToolTab>(defaultTab);
  const [downloaded, setDownloaded] = useState(false);
  const [showPartner, setShowPartner] = useState(false);

  useEffect(() => {
    void prepareOffline();
  }, []);

  const onDownloaded = () => {
    setDownloaded(true);
    setShowPartner(hasAffiliate);
  };

  return (
    <section aria-label="PDF tool">
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div role="tablist" aria-label="Tool" className="flex border-b border-slate-200">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`tab-${id}`}
              role="tab"
              type="button"
              aria-selected={tab === id}
              aria-controls={`panel-${id}`}
              onClick={() => setTab(id)}
              className={`-mb-px flex flex-1 items-center justify-center gap-2 border-b-2 px-3 py-4 text-sm font-semibold sm:flex-none sm:px-6 ${
                tab === id ? "border-brand-600 text-brand-700" : "border-transparent text-slate-600 hover:text-slate-900"
              }`}
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </button>
          ))}
        </div>
        {/* Both panels stay mounted so switching tabs never discards work. */}
        <div id="panel-redact" role="tabpanel" aria-labelledby="tab-redact" hidden={tab !== "redact"} className="p-4 sm:p-6">
          <RedactTool onDownloaded={onDownloaded} />
        </div>
        <div id="panel-merge" role="tabpanel" aria-labelledby="tab-merge" hidden={tab !== "merge"} className="p-4 sm:p-6">
          <MergeTool onDownloaded={onDownloaded} />
        </div>
      </div>
      {downloaded && <ShareLink />}
      {showPartner && <PartnerCard onDismiss={() => setShowPartner(false)} />}
      {downloaded && <SisterDownloadLink />}
    </section>
  );
}
