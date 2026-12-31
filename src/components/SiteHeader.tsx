import { ShieldCheck } from "lucide-react";
import { site } from "@/config/site";

/** `sectionBase` is "/" on pages that don't contain the linked sections themselves. */
export function SiteHeader({ sectionBase = "" }: { sectionBase?: "" | "/" }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="/" className="flex items-center gap-2 font-semibold text-brand-900">
          <ShieldCheck className="size-5 text-emerald-600" aria-hidden />
          {site.name}
        </a>
        <nav aria-label="Main" className="flex gap-4 text-sm text-slate-600 sm:gap-6">
          <a href={`${sectionBase}#how-it-works`} className="hover:text-brand-700">How it works</a>
          <a href={`${sectionBase}#faq`} className="hover:text-brand-700">FAQ</a>
        </nav>
      </div>
    </header>
  );
}
