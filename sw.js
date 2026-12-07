// Service worker — cache des assets statiques pour une expérience mobile plus rapide
const CACHE = 'mlv-v14';
const ASSETS = [
  './',
  './index.html',
  './notre-mission.html',
  './contact.html',
  './politique-confidentialite.html',
  './services-tous.html',
  './outils-industriels.html',
  './outil-convertisseur-pouces-mm.html',
  './outil-convertisseur-jauge-mm.html',
  './outil-convertisseur-unites-industrielles.html',
  './outil-calculateur-cout-immobilisation.html',
  './demande-maintenance.html',
  './demande-reparation.html',
  './demande-fabrication.html',
  './outil-estimateur-reparation-remplacement.html',
  './outil-calculateur-optimisation-coupe.html',
  './outil-calculateur-poids-metal.html',
  './assets/css/critical.css',
  './assets/css/deferred.css',
  './assets/css/tools.css',
  './assets/js/custom.js',
  './assets/js/consent.js',
  './assets/js/tools.js',
  './assets/img/logo-1.webp',
  './assets/img/banner.webp',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS).catch(() => {})));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // HTML : network-first, fallback cache
  if (req.headers.get('accept') && req.headers.get('accept').includes('text/html')) {
    e.respondWith(
      fetch(req).then(async (res) => {
        const copy = res.clone();
        const c = await caches.open(CACHE);
        await c.put(req, copy);
        return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // Assets : cache-first, fallback network
  e.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then(async (res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          const c = await caches.open(CACHE);
          await c.put(req, copy);
        }
        return res;
      });
    })
  );
});
