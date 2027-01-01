import { CookiePreferencesButton } from "@/components/CookiePreferencesButton";
import { SisterFooterLink } from "@/components/SisterLink";
import { infoPages } from "@/config/infoPages";
import { landingPages } from "@/config/pages";
import { site } from "@/config/site";
import type { ReactNode } from "react";

function LinkGroup({ id, title, links, listClass, children }: {
  id: string;
  title: string;
  links: { path: string; navLabel: string }[];
  listClass: string;
  children?: ReactNode;
}) {
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="font-semibold text-slate-900">{title}</h2>
      <ul className={`mt-3 grid gap-x-6 gap-y-2.5 ${listClass}`}>
        {links.map(({ path, navLabel }) => (
          <li key={path}>
            <a href={path} className="hover:text-brand-700 hover:underline">
              {navLabel}
            </a>
          </li>
        ))}
        {children}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-slate-600 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[3fr_1fr]">
          <LinkGroup id="popular-tools" title="Popular Privacy Tools" links={landingPages} listClass="grid-cols-2 sm:grid-cols-3" />
          <LinkGroup id="legal-info" title="Legal & Info" links={Object.values(infoPages)} listClass="grid-cols-2 md:grid-cols-1">
            <li><CookiePreferencesButton label="Cookie Preferences" /></li>
            <li><CookiePreferencesButton label="Your Privacy Choices" /></li>
          </LinkGroup>
        </div>
        <section aria-labelledby="sister-tool" className="mt-8">
          <h2 id="sister-tool" className="font-semibold text-slate-900">Sister Privacy Tool</h2>
          <p className="mt-3"><SisterFooterLink /></p>
        </section>
        <p className="mt-8 max-w-3xl">
          All processing happens locally in your browser. Always verify the output PDF before sharing. Provided as-is without legal
          warranty.
        </p>
        <p className="mt-3">
          {site.name} ·{" "}
          <a href={site.repo} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-700">
            Source code (AGPL-3.0)
          </a>
        </p>
      </div>
    </footer>
  );
}
