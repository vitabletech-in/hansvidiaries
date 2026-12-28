const CACHE_VERSION = 'hansvi-pwa-dev';

const APP_SHELL = [
  '/',
  '/model/',
  '/tools/',
  '/milestones/',
  '/sleep/',
  '/vaccines/',
  '/manifest.webmanifest',
  '/favicon.ico',
  '/apple-touch-icon.png',
  '/icon-192.png',
  '/icon-512.png',
  '/images/model/hansvi-baby-model-01.jpg',
  '/images/model/hansvi-baby-model-02.jpg',
  '/images/model/hansvi-baby-model-03.jpg',
  '/images/model/hansvi-baby-model-15.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => Promise.allSettled(APP_SHELL.map((url) => cache.add(new Request(url, {cache: 'reload'})))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const {request} = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never cache the service worker script itself
  if (url.pathname === '/sw.js') return;

  // Hashed immutable Next.js bundles: cache-first (filenames change automatically on every build)
  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      })
    );
    return;
  }

  // Pages, images, manifest, icons: network-first so updates show on the very first visit online,
  // with seamless offline fallback from cache when disconnected.
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request, {ignoreSearch: true});
        if (cached) return cached;
        if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html')) {
          const withSlash = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
          return (await caches.match(withSlash)) || caches.match('/');
        }
        return Response.error();
      })
  );
});
