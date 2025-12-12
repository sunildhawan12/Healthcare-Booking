self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('medi-cache').then((cache) => cache.addAll(['./', './index.html', './script.js']))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((response) => response || fetch(e.request)));
});