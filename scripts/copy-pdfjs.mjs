// Self-hosts every PDF.js runtime asset so the app never touches a CDN.
import { cpSync, copyFileSync, mkdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "node_modules", "pdfjs-dist");
const pub = path.join(root, "public");

mkdirSync(pub, { recursive: true });
copyFileSync(path.join(src, "build", "pdf.worker.min.mjs"), path.join(pub, "pdf.worker.min.mjs"));

// Needed to render non-embedded fonts, CJK encodings and JPEG2000/JBIG2 scans.
rmSync(path.join(pub, "pdfjs"), { recursive: true, force: true });
for (const dir of ["standard_fonts", "cmaps", "wasm", "iccs"]) {
  cpSync(path.join(src, dir), path.join(pub, "pdfjs", dir), { recursive: true });
}
console.log("Copied PDF.js worker and assets to public/");
