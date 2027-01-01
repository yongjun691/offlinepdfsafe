import { getConsent } from "./consent";

export type AnalyticsEvent =
  | "sample_pdf_loaded"
  | "pdf_redacted_downloaded"
  | "pdf_merged_downloaded"
  | "affiliate_banner_clicked"
  | "sister_tool_clicked";

export type SisterLinkLocation = "footer" | "post_download" | "pseo_callout";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Google's documented switch that stops gtag.js from sending anything. */
function setDisabled(disabled: boolean) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = disabled;
}

function deleteAnalyticsCookies() {
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
  }
}

function loadAnalytics() {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // gtag.js only understands the raw `arguments` object, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  // The banner only asks about analytics, so advertising storage stays denied.
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID!)}`;
  document.head.appendChild(script);
}

/**
 * Brings GA4 in line with the visitor's choice. gtag.js is never requested
 * before "Accept Analytics", and withdrawing stops it and removes its cookies.
 */
export function applyAnalyticsConsent() {
  if (!GA_ID) return;
  const accepted = getConsent() === "accepted";
  setDisabled(!accepted);
  if (accepted) loadAnalytics();
  else deleteAnalyticsCookies();
}

/**
 * Takes an event name and, at most, where a sister-site link was clicked, so file
 * names and document contents can't be sent.
 */
export function trackEvent(name: Exclude<AnalyticsEvent, "sister_tool_clicked">): void;
export function trackEvent(name: "sister_tool_clicked", params: { location: SisterLinkLocation }): void;
export function trackEvent(name: AnalyticsEvent, params: { location?: SisterLinkLocation } = {}) {
  if (!GA_ID || getConsent() !== "accepted") return;
  applyAnalyticsConsent();
  window.gtag?.("event", name, params);
}
