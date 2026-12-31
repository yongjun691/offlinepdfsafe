import { loadEngine } from "./pdfEngine";

let preparation: Promise<boolean> | null = null;

/**
 * Loads both PDF engines up front and caches the page for offline use.
 * Resolves to true once everything needed to work offline has been stored.
 */
export function prepareOffline() {
  preparation ??= prepare().catch(() => false);
  return preparation;
}

async function prepare(): Promise<boolean> {
  const [{ pdfjs }] = await Promise.all([loadEngine(), import("pdf-lib")]);

  if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return false;
  await navigator.serviceWorker.register("/sw.js");
  const { active } = await navigator.serviceWorker.ready;
  if (!active) return false;
  const loaded = performance
    .getEntriesByType("resource")
    .map((entry) => entry.name)
    .filter((url) => url.startsWith(`${location.origin}/_next/static/`));

  return new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = (event) => resolve(event.data === true);
    active.postMessage({ cache: [location.pathname, pdfjs.GlobalWorkerOptions.workerSrc, ...new Set(loaded)] }, [port2]);
  });
}
