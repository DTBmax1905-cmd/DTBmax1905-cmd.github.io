/* ============================================
   Service Worker — L'IA pour tous v1.0
   Stratégie : Cache-first, mise à jour en arrière-plan
   ============================================ */

const CACHE = 'iapt-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

/* Installation : mise en cache des ressources */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

/* Activation : nettoyage des anciens caches */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

/* Fetch : cache-first avec fallback réseau */
self.addEventListener('fetch', event => {
  /* Ignorer les requêtes non-GET et les URLs externes */
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      const networkFetch = fetch(event.request).then(response => {
        /* Mettre à jour le cache si la réponse est valide */
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => null);

      /* Retourner le cache immédiatement, maj en arrière-plan */
      return cached || networkFetch;
    })
  );
});
