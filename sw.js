const CACHE = "lightning-path-v10";
const ASSETS = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png",
  "icon-maskable-512.png", "assets/map-iso.webp", "assets/explorer.webp",
  "assets/obs-bush.webp", "assets/obs-rock.webp", "assets/obs-log.webp",
  "assets/obs-fence.webp", "assets/obs-pine.webp", "assets/obs-chest.webp",
  "assets/obs-dynamite.webp", "assets/obs-energybush.webp",
  "assets/candy2-0.webp", "assets/candy2-1.webp", "assets/candy2-2.webp",
  "assets/candy2-3.webp", "assets/candy2-4.webp", "assets/candy2-5.webp"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(e.request, copy));
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
