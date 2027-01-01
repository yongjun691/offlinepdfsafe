"use client";

import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { trackEvent, type SisterLinkLocation } from "@/lib/analytics";

const { name, url, description, shortDescription } = site.sisterSite;

/** The only way to link to the sister site, so the UTM tags, rel and click event stay the same everywhere. */
function SisterAnchor({ location, className, children }: { location: SisterLinkLocation; className: string; children: ReactNode }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("sister_tool_clicked", { location })}
      className={className}
    >
      {children}
    </a>
  );
}

export function SisterFooterLink() {
  return (
    <SisterAnchor location="footer" className="text-brand-700 hover:underline">
      {name} — {shortDescription}
    </SisterAnchor>
  );
}

/** Shown after a download has finished. */
export function SisterDownloadLink() {
  return (
    <p className="mt-6 px-1 text-sm text-slate-600">
      Signing a freelance contract or NDA next?{" "}
      <SisterAnchor location="post_download" className="font-medium text-brand-700 underline">
        Scan it for red flags 100% locally with {name} →
      </SisterAnchor>
    </p>
  );
}

export function SisterCallout() {
  return (
    <aside aria-label="Related Local Privacy Tool" className="mb-14 rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-600">Related Local Privacy Tool</p>
      <p className="mt-1 font-semibold text-slate-900">{name}</p>
      <p className="mt-1 text-sm text-slate-600">{description}</p>
      <SisterAnchor location="pseo_callout" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline">
        Open {name}
        <ArrowRight className="size-4" aria-hidden />
      </SisterAnchor>
    </aside>
  );
}
