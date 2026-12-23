const CACHE = "defi-picto-v2";
const ASSETS = [
  "./index.html",
  "./manifest.json",
  "./Icons/icon-192.png",
  "./Icons/icon-512.png",
  "./images/2026-05.png",
  "./images/2026-06.png",
  "./images/2026-07.png",
  "./images/2026-08.png",
  "./images/2026-09.png",
  "./images/2026-10.png",
  "./images/2026-11.png",
  "./images/2026-12.png"
];

// Installation : mise en cache des fichiers essentiels
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activation : suppression des anciens caches
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch : cache-first (fonctionne hors ligne)
self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
