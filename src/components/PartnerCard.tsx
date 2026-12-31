import { ArrowUpRight, X } from "lucide-react";
import { site } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

/** Shown only after a download has finished. */
export function PartnerCard({ onDismiss }: { onDismiss: () => void }) {
  const { title, description, cta, url, disclosure } = site.affiliate;
  return (
    <aside aria-label="Affiliate recommendation" className="mt-6">
      <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex-1">
          <p className="font-semibold text-slate-900">{title}</p>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
          <a
            href={url}
            onClick={() => trackEvent("affiliate_banner_clicked")}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
          >
            {cta}
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
        <button type="button" onClick={onDismiss} aria-label="Dismiss" className="rounded p-1 text-slate-500 hover:bg-slate-100">
          <X className="size-4" aria-hidden />
        </button>
      </div>
      <p className="mt-2 px-1 text-sm text-slate-700">{disclosure}</p>
    </aside>
  );
}
