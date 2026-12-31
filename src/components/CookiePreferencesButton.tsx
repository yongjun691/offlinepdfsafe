"use client";

import { openCookiePreferences } from "@/lib/consent";

export function CookiePreferencesButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={openCookiePreferences} className="text-left hover:text-brand-700 hover:underline">
      {label}
    </button>
  );
}
