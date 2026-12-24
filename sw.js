// SEDES Santa Cruz — Limpiador automático de caché (sw.js)
// Reemplaza el Service Worker antiguo para que todos los celulares carguen siempre la última versión de index.html
// NO borra IndexedDB ni localStorage (las actas y configuración local quedan intactas).

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((clients) => {
        clients.forEach((client) => {
          if (client && "navigate" in client) {
            client.navigate(client.url);
          }
        });
      })
  );
});
