/* ==========================================================================
   WEMBLEY ACADEMY — service-worker.js
   Offline Foundation: Caches core assets for offline access.
   ========================================================================== */

const CACHE_NAME = 'wembley-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/about.html',
  '/academics.html',
  '/facilities.html',
  '/campus-life.html',
  '/admissions.html',
  '/contact.html',
  '/css/style.css',
  '/css/components.css',
  '/css/animations.css',
  '/css/responsive.css',
  '/js/main.js',
  '/js/navigation.js',
  '/js/animations.js',
  '/assets/wa.jpg',
  '/assets/logo.jpg'
];

// 1. Install Event: Cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Opened cache');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// 2. Activate Event: Clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// 3. Fetch Event: Serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Cache hit - return response
      if (response) {
        return response;
      }
      return fetch(event.request);
    })
  );
});