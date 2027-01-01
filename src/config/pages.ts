import type { Metadata } from "next";
import { corePages } from "./corePages";
import { documentPages } from "./documentPages";
import { ogImage, ogImageSvg, site } from "./site";

export type ToolTab = "redact" | "merge";

export interface Faq {
  question: string;
  answer: string;
}

export interface PageContent {
  path: string;
  /** Short name for footer navigation. */
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  defaultTab: ToolTab;
  /** Prominent notice shown above the tool. */
  disclaimer?: { title: string; body: string };
  /** Document-specific advice shown between the tool and How it works. */
  guide?: { title: string; sections: { heading: string; body: string }[] };
  /** Shows the sister-site card between How it works and the FAQ. */
  showSisterTool?: boolean;
  faqs: Faq[];
}

const faq = {
  upload: {
    question: "Are my PDFs uploaded to a server?",
    answer:
      "No. Your browser opens, edits and saves the file on your own device. There is no upload endpoint, account system or database behind this tool. You can confirm it in the Network tab of your browser's developer tools.",
  },
  blackBox: {
    question: "Why isn't drawing a black box in a PDF editor enough?",
    answer:
      "Many editors place the box on top of the page and leave the text underneath. Anyone can select, copy or extract it. With flattening on, this tool turns each page into an image, paints the covered pixels black and builds a new PDF from those images, so the covered text is not in the file.",
  },
  autoDetect: {
    question: "Does auto-detect find every piece of sensitive information?",
    answer:
      "No automatic check can promise that. It looks for US Social Security numbers, email addresses, phone numbers and 12 to 16 digit numbers in selectable text. It does not find names or street addresses, and it cannot read scanned pages. Review every page and add boxes by hand where needed.",
  },
  offline: {
    question: "Can I use it without an internet connection?",
    answer:
      "Yes. Open the page once while you are online and give it a moment to finish loading. Then switch on airplane mode and work as usual.",
  },
  searchable: {
    question: "Will the redacted PDF still be searchable?",
    answer:
      "Flattened pages are images, so their text cannot be searched or selected. If you turn off \"Flatten all pages\", only pages with redaction boxes become images and the other pages keep their text. Leave it on when you want the strongest protection.",
  },
} satisfies Record<string, Faq>;

export const homePage: PageContent = {
  path: "/",
  navLabel: "PDF redaction & merge",
  metaTitle: `${site.name}: ${site.title}`,
  metaDescription: site.description,
  h1: "Redact & Merge PDFs 100% Locally. Zero Server Uploads.",
  intro:
    "Black out sensitive details for good, or combine several PDFs into one. Everything runs in your browser, so your files stay on your device.",
  defaultTab: "redact",
  faqs: [faq.upload, faq.blackBox, faq.autoDetect, faq.offline, faq.searchable],
};

export const landingPages: PageContent[] = [...corePages, ...documentPages];

export function getLandingPage(path: string): PageContent {
  const page = landingPages.find((p) => p.path === path);
  if (!page) throw new Error(`Unknown landing page: ${path}`);
  return page;
}

export function pageMetadata(page: Pick<PageContent, "path" | "metaTitle" | "metaDescription">): Metadata {
  return {
    title: { absolute: page.path === "/" ? page.metaTitle : `${page.metaTitle} | ${site.name}` },
    description: page.metaDescription,
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: page.metaTitle,
      description: page.metaDescription,
      url: page.path,
      // Next.js replaces the layout's openGraph object, so the image is repeated here.
      images: [ogImage, ogImageSvg],
    },
    twitter: { card: "summary_large_image", title: page.metaTitle, description: page.metaDescription, images: [ogImage] },
  };
}
