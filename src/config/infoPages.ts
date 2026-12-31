import { site } from "./site";

export const infoPages = {
  privacy: {
    path: "/privacy-policy",
    navLabel: "Privacy Policy",
    metaTitle: "Privacy Policy",
    metaDescription: `How ${site.name} handles your data. PDF files are processed in your browser and never uploaded. Details on analytics and advertising cookies.`,
  },
  terms: {
    path: "/terms-of-service",
    navLabel: "Terms of Service",
    metaTitle: "Terms of Service",
    metaDescription: `The terms for using ${site.name}. The tool is provided as-is, is not legal advice, and you are responsible for checking every output file.`,
  },
  about: {
    path: "/about",
    navLabel: "About",
    metaTitle: "About: Why We Built a Local PDF Redactor",
    metaDescription: `Why ${site.name} runs entirely in your browser, and how turning pages into images removes redacted text for good.`,
  },
  contact: {
    path: "/contact",
    navLabel: "Contact",
    metaTitle: "Contact and Bug Reports",
    metaDescription: `Contact ${site.name} by email with questions, feedback or bug reports. Learn what to include and what not to send.`,
  },
};
