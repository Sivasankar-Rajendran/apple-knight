// Network first, so players get updates when online; cached copy when offline.
const CACHE = 'knight-scholar-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon.svg',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Other apps on the same github.io address have caches too: only remove our own.
  e.waitUntil(caches.keys()
    .then(names => Promise.all(names
      .filter(n => n.startsWith('knight-scholar-') && n !== CACHE)
      .map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(request);
      if (res.ok) e.waitUntil(cache.put(request, res.clone()));
      return res;
    } catch (err) {
      const hit = await cache.match(request, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
