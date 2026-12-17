const CACHE_NAME = "sedes-inspecciones-scz-v3.1";
const CORE_ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./assets/logo-scz.png", "./assets/logo-scz-white.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(CORE_ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then(cached => fetch(e.request).then(res => {
    if (res && res.status === 200 && res.type === "basic") { const cl = res.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, cl)); }
    return res;
  }).catch(() => cached) || cached));
});
