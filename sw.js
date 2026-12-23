const CACHE_NAME = 'mirante-amay-multipage-v41';
const ASSETS = [
  '/', '/index.html', '/obras.html', '/ideias.html', '/pomar.html', '/agua.html',
  '/equipe.html', '/imoveis.html', '/frota.html', '/saude.html', '/financeiro.html',
  '/cadastros.html', '/style.css', '/app.js', '/manifest.json', '/logo.png',
  '/icon-192.png', '/icon-512.png', '/assets/serra-panorama.jpg',
  '/assets/serra-vale.jpg', '/assets/serra-arcoiris.jpg'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS.map((a) => cache.add(a)))
    )
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.pathname.startsWith('/api/')) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok && !res.redirected) {
          const copy = res.clone();
          e.waitUntil(caches.open(CACHE_NAME).then((c) => c.put(e.request, copy)).catch(() => {}));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
