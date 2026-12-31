import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

/** Text page layout for policies and company information. */
export function InfoPage({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <>
      <SiteHeader sectionBase="/" />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <article className="max-w-3xl leading-relaxed text-slate-700 [&_a]:font-medium [&_a]:text-brand-700 [&_a]:underline [&_h2]:mt-9 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-900 [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
          <h1 className="text-3xl font-bold tracking-tight text-balance text-brand-900 sm:text-4xl">{title}</h1>
          {updated && <p className="text-sm text-slate-600">Last updated: {updated}</p>}
          {children}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
