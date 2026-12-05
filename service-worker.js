const CACHE_NAME = 'jj-portfolio-v5.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './css/style.css?v=5.0',
  './js/firebase-config.js?v=5.0',
  './js/i18n.js?v=5.0',
  './js/data.js?v=5.0',
  './js/app.js?v=5.0',
  './js/admin.js?v=5.0',
  './images/logo-nav.png',
  './images/icon-192.png',
  './manifest.json'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Never intercept external API calls (Firestore, Fonts, EmailJS, Translate, Video Range requests)
  if (url.origin !== self.location.origin) return;
  if (req.headers.get('range') || url.pathname.endsWith('.mp4')) return;

  const isCodeOrDoc =
    req.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.json') ||
    url.pathname === '/';

  if (isCodeOrDoc) {
    // Network-First: Always serve fresh code, fallback to cache when offline
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
  } else {
    // Stale-While-Revalidate for local static images/icons
    event.respondWith(
      caches.match(req).then(cached => {
        const fetched = fetch(req)
          .then(res => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || fetched;
      })
    );
  }
});
