export type PiiType = "ssn" | "email" | "phone" | "number";

export const PII_LABELS: Record<PiiType, string> = {
  ssn: "SSN",
  email: "Email",
  phone: "Phone",
  number: "Card / account number",
};

const PATTERNS: [PiiType, RegExp][] = [
  ["ssn", /\b\d{3}-\d{2}-\d{4}\b/g],
  ["email", /[A-Z0-9._%+'-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)*\.[A-Z]{2,}/gi],
  // 12-16 digits, plain or in card-style groups (4-4-4-4 and Amex 4-6-5).
  ["number", /(?<!\d)(?:\d{12,16}|\d{4}([ -])\d{4}\1\d{4}(?:\1\d{1,4})?|\d{4}[ -]\d{6}[ -]\d{5})(?!\d)/g],
  // US / Canada: (555) 123-4567, 555-123-4567, +1 555.123.4567
  ["phone", /(?<![\d+])(?:\+?1[ .-]?)?(?:\(\d{3}\) ?|\d{3}[ .-])\d{3}[ .-]\d{4}(?!\d)/g],
  // International format, including +44, +61 and +1 without separators
  ["phone", /(?<!\d)\+\d{1,3}(?:[ .-]?\(?\d{1,5}\)?){2,5}(?!\d)/g],
  // UK / Ireland / Australia national format: 020 7946 0958, 07700 900123
  ["phone", /(?<!\d)(?:\(0\d{1,4}\)|0\d{1,4})[ -]\d{3,4}[ -]?\d{3,4}(?!\d)/g],
];

export interface PiiMatch {
  type: PiiType;
  start: number;
  end: number;
}

/** Replaces look-alike hyphens and spaces one-for-one, so indexes stay valid. */
function normalize(text: string) {
  return text.replace(/[\u2010-\u2015\u2212\uFE63\uFF0D]/g, "-").replace(/[\u00A0\u2000-\u200A\u202F]/g, " ");
}

export function findPii(raw: string): PiiMatch[] {
  const text = normalize(raw);
  const found: PiiMatch[] = [];
  for (const [type, regex] of PATTERNS) {
    for (const m of text.matchAll(regex)) {
      const start = m.index;
      const end = start + m[0].length;
      if (found.some((f) => f.start <= start && f.end >= end)) continue;
      if (type === "phone" && m[0].replace(/\D/g, "").length < 9) continue;
      found.push({ type, start, end });
    }
  }
  return found;
}
