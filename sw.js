// 離線快取：第一次連線後，沒有網路也能玩
const CACHE = 'coloring-house-v10';
const ASSETS = [
  './',
  'index.html',
  'styles.css',
  'app.js',
  'templates.js',
  'images.js',
  'game.html',
  'game.css',
  'game.js',
  'images/princess-garden.png',
  'images/princess-star.png',
  'images/princess-forest.png',
  'images/princess-sea.png',
  'images/princess-castle.png',
  'images/princess-hard-garden.png',
  'images/princess-hard-star.png',
  'images/princess-hard-castle.png',
  'images/animal-bear.png',
  'images/animal-bunny.png',
  'images/animal-elephant.png',
  'images/animal-sea.png',
  'images/toy-train.png',
  'images/mid-unicorn.png',
  'images/mid-mermaid.png',
  'images/hard-owl.png',
  'images/hard-under.png',
  'images/hard-forest.png',
  'images/thumbs/animal-bear.jpg',
  'images/thumbs/animal-bunny.jpg',
  'images/thumbs/animal-elephant.jpg',
  'images/thumbs/animal-sea.jpg',
  'images/thumbs/hard-forest.jpg',
  'images/thumbs/hard-owl.jpg',
  'images/thumbs/hard-under.jpg',
  'images/thumbs/mid-mermaid.jpg',
  'images/thumbs/mid-unicorn.jpg',
  'images/thumbs/princess-castle.jpg',
  'images/thumbs/princess-forest.jpg',
  'images/thumbs/princess-garden.jpg',
  'images/thumbs/princess-hard-castle.jpg',
  'images/thumbs/princess-hard-garden.jpg',
  'images/thumbs/princess-hard-star.jpg',
  'images/thumbs/princess-sea.jpg',
  'images/thumbs/princess-star.jpg',
  'images/thumbs/toy-train.jpg',
  'ages.js',
  'shared.js',
  'sparkle.js',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 先給快取、背景更新（下次開啟就是最新版）
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
