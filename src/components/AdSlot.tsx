"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { getConsent, subscribeConsent } from "@/lib/consent";
import { adSense } from "@/lib/monetization";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * One AdSense display unit. Renders nothing until real IDs are set in
 * NEXT_PUBLIC_ADSENSE_ID and NEXT_PUBLIC_ADSENSE_SLOT, and nothing before the
 * visitor accepts cookies. Keep it away from the upload and download buttons to
 * stay within AdSense placement policy.
 *
 * Before setting the IDs: the cookie banner asks about analytics only, so its
 * wording has to cover ads too, and Google requires a certified consent platform
 * (for example AdSense's own "Privacy & messaging") in the EEA, UK and Switzerland.
 */
export function AdSlot() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);
  if (!adSense || consent !== "accepted") return null;
  return <AdUnit {...adSense} />;
}

function AdUnit({ client, slot }: { client: string; slot: string }) {
  const requested = useRef(false);

  useEffect(() => {
    if (requested.current) return;
    requested.current = true;
    if (!document.querySelector("script[data-adsense]")) {
      const script = document.createElement("script");
      script.async = true;
      script.crossOrigin = "anonymous";
      script.dataset.adsense = "";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
      document.head.appendChild(script);
    }
    (window.adsbygoogle = window.adsbygoogle ?? []).push({});
  }, [client]);

  return (
    <aside aria-label="Advertisement" className="my-14">
      <p className="mb-1 text-center text-xs font-medium text-slate-600">Advertisement</p>
      <ins
        className="adsbygoogle block"
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
