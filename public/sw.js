const CACHE = "sozoq-offline-v3";
const OFFLINE_URL = "/offline.html";
// assets the offline page needs to render without a network
const OFFLINE_ASSETS = [
  "/assets/images/cat-404.webp",
  "/fonts/LunchtimeDoublySo.ttf",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (c) => {
      await c.add(OFFLINE_URL); // required
      // optional: a missing asset must not break the install
      await Promise.allSettled(OFFLINE_ASSETS.map((u) => c.add(u)));
    }),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)),
        ),
      ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;

  // page navigations: network first, offline page if the network is gone
  if (req.mode === "navigate") {
    event.respondWith(fetch(req).catch(() => caches.match(OFFLINE_URL)));
    return;
  }

  // the offline page's own image + font: cache first
  const url = new URL(req.url);
  if (
    url.origin === self.location.origin &&
    OFFLINE_ASSETS.includes(url.pathname)
  ) {
    event.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
  }
});
