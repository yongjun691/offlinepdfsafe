import { site } from "@/config/site";

/** Rejects stand-ins such as 0000000000 or 1234567890123456. */
function isRealNumber(digits: string) {
  return !/^(\d)\1+$/.test(digits) && !"12345678901234567890".startsWith(digits);
}

function readAdSense() {
  // Next.js inlines these only when they are written out in full.
  const client = /^(?:ca-)?pub-(\d{16})$/.exec(process.env.NEXT_PUBLIC_ADSENSE_ID?.trim() ?? "")?.[1];
  const slot = /^\d{8,12}$/.exec(process.env.NEXT_PUBLIC_ADSENSE_SLOT?.trim() ?? "")?.[0];
  if (!client || !slot || !isRealNumber(client) || !isRealNumber(slot)) return null;
  return { client: `ca-pub-${client}`, slot };
}

/** null until real AdSense IDs are set, which keeps the ad area off the page. */
export const adSense = readAdSense();

function isRealUrl(value: string) {
  try {
    const { protocol, hostname } = new URL(value);
    return protocol === "https:" && !/(^|\.)example(\.(com|org|net))?$/.test(hostname);
  } catch {
    return false; // empty, "#" or not a full URL
  }
}

/** false until site.affiliate.url is a real link, which hides the card and its disclosure. */
export const hasAffiliate = isRealUrl(site.affiliate.url);
