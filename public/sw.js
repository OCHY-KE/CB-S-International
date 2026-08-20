const CACHE_NAME = 'cbsi-safaris-v1';
const STATIC_CACHE = 'cbsi-static-v1';
const IMAGE_CACHE = 'cbsi-images-v1';

// Core assets to pre-cache immediately on installation
const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/favicon.svg',
  '/icons.svg',
  'https://res.cloudinary.com/cioghqt5/image/upload/v1786973128/cbsi1.ico',
  'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1600',
  'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&q=80&w=1600',
  'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&q=80&w=1600',
  'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&q=80&w=1600',
  'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&q=80&w=1600'
];

// Install Event: Pre-cache critical core shell & media
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      console.log('[CBSI Pre-cache] Pre-caching core application shell & key assets');
      return cache.addAll(PRECACHE_ASSETS).catch((err) => {
        console.warn('[CBSI Pre-cache] Some assets failed to pre-cache during install:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate Event: Clean up stale caches
self.addEventListener('activate', (event) => {
  const currentCaches = [STATIC_CACHE, IMAGE_CACHE, CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (!currentCaches.includes(cacheName)) {
            console.log('[CBSI ServiceWorker] Deleting legacy cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Cache-First for images, Stale-While-Revalidate for static assets, Network-First for navigation
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests and browser-extension requests
  if (request.method !== 'GET' || !url.protocol.startsWith('http')) {
    return;
  }

  // Strategy 1: Image caching (Cache-First with network fallback)
  if (
    request.destination === 'image' ||
    url.hostname.includes('unsplash.com') ||
    url.hostname.includes('cloudinary.com') ||
    url.pathname.match(/\.(png|jpg|jpeg|svg|webp|gif|ico)$/i)
  ) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then(async (cache) => {
        const cachedResponse = await cache.match(request);
        if (cachedResponse) {
          return cachedResponse;
        }

        try {
          const networkResponse = await fetch(request);
          if (networkResponse && networkResponse.status === 200) {
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        } catch (error) {
          // Fallback to placeholder if offline
          console.warn('[CBSI Pre-cache] Image fetch failed, using offline fallback', error);
          return cachedResponse || new Response(
            `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="100%" height="100%" fill="#071321"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#c5a059" font-family="sans-serif" font-size="16">CBSI Expedition Media (Offline)</text></svg>`,
            { headers: { 'Content-Type': 'image/svg+xml' } }
          );
        }
      })
    );
    return;
  }

  // Strategy 2: Navigation requests (Network-First with Cache Fallback for offline SPA)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(async () => {
        const cache = await caches.open(STATIC_CACHE);
        const cachedIndex = await cache.match('/index.html') || await cache.match('/');
        return cachedIndex || caches.match(request);
      })
    );
    return;
  }

  // Strategy 3: CSS/JS Scripts/Fonts (Stale-While-Revalidate)
  if (
    request.destination === 'script' ||
    request.destination === 'style' ||
    request.destination === 'font' ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css')
  ) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cachedResponse = await cache.match(request);
        const fetchPromise = fetch(request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        }).catch(() => cachedResponse);

        return cachedResponse || fetchPromise;
      })
    );
    return;
  }

  // Default: Network with cache fallback
  event.respondWith(
    fetch(request).catch(() => caches.match(request))
  );
});

// Custom Message listener for programmatic precache commands
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'PRECACHE_URLS') {
    const urls = event.data.urls || [];
    caches.open(IMAGE_CACHE).then((cache) => {
      urls.forEach((url) => {
        fetch(url, { mode: 'no-cors' }).then((response) => {
          if (response) cache.put(url, response);
        }).catch((err) => console.debug('[CBSI Pre-cache] Background prefetch failed for:', url, err));
      });
    });
  }
});
