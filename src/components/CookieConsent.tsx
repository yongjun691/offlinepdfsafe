"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { infoPages } from "@/config/infoPages";
import { applyAnalyticsConsent } from "@/lib/analytics";
import { getConsent, onOpenCookiePreferences, setConsent, subscribeConsent, type Consent } from "@/lib/consent";

// Both choices share one style on purpose: neither may look like the default.
const CHOICE_BUTTON =
  "flex-1 rounded-lg border border-slate-400 bg-white px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-slate-900 hover:bg-slate-100";

export function CookieConsent() {
  // The static HTML is rendered as "loading", so the banner never flashes for returning visitors.
  const consent = useSyncExternalStore<Consent | null | "loading">(subscribeConsent, getConsent, () => "loading");
  const [reopened, setReopened] = useState(false);
  const banner = useRef<HTMLElement>(null);

  useEffect(applyAnalyticsConsent, [consent]);
  useEffect(() => onOpenCookiePreferences(() => setReopened(true)), []);
  useEffect(() => {
    if (reopened) banner.current?.focus();
  }, [reopened]);

  if (consent === "loading" || (consent !== null && !reopened)) return null;

  const choose = (choice: Consent) => {
    setConsent(choice);
    setReopened(false);
  };

  return (
    <section
      ref={banner}
      tabIndex={-1}
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-300 bg-white shadow-[0_-4px_16px_rgb(15_23_42/0.08)] outline-none"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:gap-8">
        <p className="flex-1 text-sm leading-relaxed text-slate-700">
          We&apos;d like to use Google Analytics cookies to see how the site is used. They load only if you accept. Your PDF files are
          never included. <a href={infoPages.privacy.path} className="font-medium text-brand-700 underline">Privacy Policy</a>
          {consent && (
            <span className="mt-1 block font-medium text-slate-900">
              Current choice: analytics {consent === "accepted" ? "accepted" : "rejected"}.
            </span>
          )}
        </p>
        <div className="flex flex-wrap gap-3 md:w-96 md:flex-nowrap">
          <button type="button" className={CHOICE_BUTTON} onClick={() => choose("accepted")}>
            Accept Analytics
          </button>
          <button type="button" className={CHOICE_BUTTON} onClick={() => choose("rejected")}>
            Reject Non-Essential
          </button>
        </div>
      </div>
    </section>
  );
}
