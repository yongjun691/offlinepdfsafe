import { EyeOff, Image as ImageIcon, MousePointerClick } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { FaqSection } from "@/components/FaqSection";
import { PdfTool } from "@/components/PdfTool";
import { SisterCallout } from "@/components/SisterLink";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TrustBadges } from "@/components/TrustBadges";
import type { PageContent } from "@/config/pages";

const STEPS = [
  {
    icon: MousePointerClick,
    title: "Mark what's private",
    body: "Drag boxes over anything you want gone, or let auto-detect find SSNs, emails, phone numbers and long account numbers.",
  },
  {
    icon: ImageIcon,
    title: "Pages become images",
    body: "Your browser redraws each page as a high-resolution image and paints the marked areas solid black, pixel by pixel.",
  },
  {
    icon: EyeOff,
    title: "A new PDF is built",
    body: "Those images go into a brand-new PDF. The original text layer is left behind, so there is nothing under the black to copy.",
  },
];

export function LandingPage({ content }: { content: PageContent }) {
  return (
    <>
      <SiteHeader />

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        <section className="py-10 text-center sm:py-14">
          <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-balance text-brand-900 sm:text-5xl sm:leading-[1.1]">
            {content.h1}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-pretty text-slate-600 sm:text-lg">{content.intro}</p>
          <TrustBadges />
        </section>

        {content.disclaimer && (
          <aside aria-label="Disclaimer" className="mb-6 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
            <strong className="font-semibold">{content.disclaimer.title}</strong> {content.disclaimer.body}
          </aside>
        )}

        <PdfTool defaultTab={content.defaultTab} />

        <hr className="my-14 border-slate-200" />

        {content.guide && (
          <section className="mb-14 max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-balance text-brand-900">{content.guide.title}</h2>
            {content.guide.sections.map(({ heading, body }) => (
              <div key={heading} className="mt-6">
                <h3 className="font-semibold text-slate-900">{heading}</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{body}</p>
              </div>
            ))}
          </section>
        )}

        <section id="how-it-works" className="mb-14 scroll-mt-6">
          <h2 className="text-2xl font-bold tracking-tight text-brand-900">How it works</h2>
          <ol className="mt-6 grid gap-8 sm:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <li key={title}>
                <Icon className="size-6 text-emerald-600" aria-hidden />
                <h3 className="mt-3 font-semibold text-slate-900">
                  {i + 1}. {title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 rounded-lg bg-brand-50 p-5 text-sm leading-relaxed text-brand-900">
            <strong className="font-semibold">Why flattening is safer than a black box.</strong> A black rectangle added in an
            ordinary editor is often just another object on top of the page. The words below it can still be selected, searched or
            extracted. Rasterized flattening replaces the page with pixels, so the covered words no longer exist in the file.
          </div>
        </section>

        {content.showSisterTool && <SisterCallout />}

        <AdSlot />

        <FaqSection faqs={content.faqs} />
      </main>

      <SiteFooter />
    </>
  );
}
