const CACHE_NAME = 'photos-pwa-v5';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './watch.jpg',
  './daily-1.jpg',
  './daily-2.jpg',
  './daily-3.jpg',
  './daily-4.jpg',
  './daily-5.jpg',
  './daily-6.jpg',
  './daily-7.jpg',
  './daily-8.jpg',
  './daily-9.jpg',
  './daily-10.jpg',
  './daily-11.jpg',
  './daily-12.jpg',
  './daily-13.jpg',
  './daily-14.jpg',
  './daily-15.jpg',
  './daily-16.jpg',
  './daily-17.jpg',
  './daily-18.jpg',
  './daily-19.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('ntfy.envs.net') || event.request.url.includes('ntfy.sh')) {
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
