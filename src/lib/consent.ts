/** "accepted" allows Google Analytics. Everything else keeps it off. */
export type Consent = "accepted" | "rejected";

const KEY = "cookie-consent";
const listeners = new Set<() => void>();
/** Used when localStorage is blocked, so a choice still holds for this visit. */
let sessionChoice: Consent | null = null;

/** The visitor's choice, or null if they haven't made one yet. */
export function getConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    saved = sessionChoice;
  }
  if (saved === "accepted" || saved === "rejected") return saved;
  // Global Privacy Control is a browser-level opt-out, so treat it as a rejection.
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return "rejected";
  return null;
}

export function setConsent(choice: Consent) {
  sessionChoice = choice;
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Kept in memory only.
  }
  listeners.forEach((notify) => notify());
}

export function subscribeConsent(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify); // a change made in another tab
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

const OPEN_EVENT = "open-cookie-preferences";

export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookiePreferences(handler: () => void) {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}
