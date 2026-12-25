const CACHE = "lightning-path-v5";
const ASSETS = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png",
  "icon-maskable-512.png", "assets/map-bg.webp", "assets/farmer.webp",
  "assets/candy-0.webp", "assets/candy-1.webp", "assets/candy-2.webp",
  "assets/candy-3.webp", "assets/candy-4.webp", "assets/candy-5.webp"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* network-first so updates arrive, cache fallback for offline play */
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
