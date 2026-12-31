// Offline cache for the app shell and PDF engine. It only handles same-origin
// GET requests for site assets; user files never pass through it.
const CACHE = "app-v1";
const CORE = [
  "/",
  "/pdfjs/wasm/jbig2.wasm",
  "/pdfjs/wasm/openjpeg.wasm",
  "/pdfjs/wasm/qcms_bg.wasm",
  "/pdfjs/iccs/CGATS001Compat-v2-micro.icc",
  ...[
    "FoxitDingbats.pfb", "FoxitFixed.pfb", "FoxitFixedBold.pfb", "FoxitFixedBoldItalic.pfb", "FoxitFixedItalic.pfb",
    "FoxitSerif.pfb", "FoxitSerifBold.pfb", "FoxitSerifBoldItalic.pfb", "FoxitSerifItalic.pfb", "FoxitSymbol.pfb",
    "LiberationSans-Bold.ttf", "LiberationSans-BoldItalic.ttf", "LiberationSans-Italic.ttf", "LiberationSans-Regular.ttf",
  ].map((f) => `/pdfjs/standard_fonts/${f}`),
];

async function addAll(urls) {
  const cache = await caches.open(CACHE);
  const results = await Promise.allSettled(urls.map((url) => cache.add(url)));
  return results.every((result) => result.status === "fulfilled");
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(addAll(CORE));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key !== CACHE) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

// The page reports what it loaded before this worker took control, and is told
// whether everything was stored.
self.addEventListener("message", (event) => {
  if (!Array.isArray(event.data?.cache)) return;
  event.waitUntil(addAll([...CORE, ...event.data.cache]).then((ok) => event.ports[0]?.postMessage(ok)));
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const immutable = url.pathname.startsWith("/_next/static/");
      if (immutable) {
        const hit = await cache.match(request);
        if (hit) return hit;
      }
      try {
        const response = await fetch(request);
        if (response.ok && response.status === 200) event.waitUntil(cache.put(request, response.clone()));
        return response;
      } catch (err) {
        const hit =
          (await cache.match(request, { ignoreVary: true })) ??
          (await cache.match(request, { ignoreSearch: true, ignoreVary: true }));
        if (hit) return hit;
        throw err;
      }
    })(),
  );
});
