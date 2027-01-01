/** Everything you need to rebrand the site lives here (plus public/og-image.svg). */
export const site = {
  name: "OfflinePDFSafe",
  domain: "offlinepdfsafe.com",
  /** No trailing slash. Used for canonical URLs, the sitemap and robots.txt. */
  url: "https://offlinepdfsafe.com",
  email: "contact@offlinepdfsafe.com",
  repo: "https://github.com/yongjun691/offlinepdfsafe",
  title: "Redact & Merge PDFs Offline",
  description:
    "Permanently redact sensitive information and merge PDFs in your browser. Your files are never uploaded, and it works in airplane mode.",
  recommendedFileSizeMb: 50,
  /** Link to it only through src/components/SisterLink.tsx, which adds the click event. */
  sisterSite: {
    name: "SafeClauseCheck",
    shortDescription: "Local Contract & NDA Checker",
    description: "100% Browser-Local Freelance Contract & NDA Red-Flag Checker",
    url: "https://safeclausecheck.com?utm_source=offlinepdfsafe&utm_medium=cross_promo&utm_campaign=sister_tool",
  },
  affiliate: {
    title: "Need end-to-end encrypted storage for sensitive PDFs?",
    description: "Proton Drive encrypts files on your device before they are stored.",
    cta: "See Proton Drive",
    /** Paste your real affiliate link here. While it is empty, "#" or example.com, the card stays hidden. */
    url: "",
    /** FTC disclosure shown right below the card. Keep it whenever `url` can earn a commission. */
    disclosure:
      "Affiliate Disclosure: We may earn a commission if you sign up through this link, at no additional cost to you.",
  },
} as const;

/** Link previews on X, Reddit and Facebook need a PNG; it is built by src/app/og-image.png/route.tsx. */
export const ogImage = {
  url: "/og-image.png",
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "100% Client-Side PDF Redactor • Zero Uploads",
};

export const ogImageSvg = { ...ogImage, url: "/og-image.svg", type: "image/svg+xml" };
