const CACHE_NAME = 'gss-pwa-v1';
const ASSETS = [
  '/ghoroa-selai-seba/',
  '/ghoroa-selai-seba/index.html',
  '/ghoroa-selai-seba/manifest.json',
  '/ghoroa-selai-seba/icon.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
