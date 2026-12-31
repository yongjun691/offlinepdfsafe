// Collects the license texts of packages shipped to the browser.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PACKAGES = [
  "pdfjs-dist", "pdf-lib", "@pdf-lib/standard-fonts", "@pdf-lib/upng", "pako", "tslib",
  "lucide-react", "next", "react", "react-dom", "scheduler", "@swc/helpers",
];

const sections = PACKAGES.map((name) => {
  const dir = path.join(root, "node_modules", name);
  const { version, license } = JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8"));
  const file = readdirSync(dir).find((f) => /^licen[sc]e(\.|$)/i.test(f));
  if (!file) throw new Error(`No license file found for ${name}`);
  return `${"=".repeat(72)}\n${name} ${version} (${license})\n${"=".repeat(72)}\n\n${readFileSync(path.join(dir, file), "utf8").trim()}\n`;
});

const intro =
  "Third-party software included in this website\n\n" +
  "Licenses for the fonts and WebAssembly modules used by PDF.js are stored next to\n" +
  "those files, in /pdfjs/standard_fonts/, /pdfjs/cmaps/, /pdfjs/wasm/ and /pdfjs/iccs/.\n";
writeFileSync(path.join(root, "public", "third-party-licenses.txt"), [intro, ...sections].join("\n"));
console.log(`Wrote licenses for ${PACKAGES.length} packages`);
