
const CACHE_NAME = 'travelmate-v1';

const FILES = [
  '/',
  '/index.html',
  '/flights.html',
  '/travelers.html',
  '/manifest.json'
];

// Sayt fayllarini oldindan saqlash
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES);
    })
  );
  self.skipWaiting();
});

// Eski keshlarni tozalash
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Internet bo'lmasa saqlangan sahifani ochish
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, copy);
          });
        }
        return response;
      })
      .catch(async () => {
        const saved = await caches.match(event.request);
        return saved || await caches.match('/index.html');
      })
  );
});
