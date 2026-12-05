// 離線快取：第一次連線後，沒有網路也能玩
const CACHE = 'coloring-house-v19';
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
  'images/princess-hard-star.png',
  'images/animal-bear.png',
  'images/animal-bunny.png',
  'images/animal-elephant.png',
  'images/animal-sea.png',
  'images/toy-train.png',
  'images/mid-mermaid.png',
  'images/thumbs/animal-bear.jpg',
  'images/thumbs/animal-bunny.jpg',
  'images/thumbs/animal-elephant.jpg',
  'images/thumbs/animal-sea.jpg',
  'images/thumbs/mid-mermaid.jpg',
  'images/thumbs/princess-castle.jpg',
  'images/thumbs/princess-forest.jpg',
  'images/thumbs/princess-garden.jpg',
  'images/thumbs/princess-hard-star.jpg',
  'images/thumbs/princess-sea.jpg',
  'images/thumbs/princess-star.jpg',
  'images/thumbs/toy-train.jpg',
  'images/hard-dragon.png',
  'images/hard-picnic.png',
  'images/thumbs/hard-dragon.jpg',
  'images/thumbs/hard-picnic.jpg',
  'images/fruit-basket.png',
  'images/thumbs/fruit-basket.jpg',
  'images/fruit-banana.png',
  'images/thumbs/fruit-banana.jpg',
  'images/fruit-melon.png',
  'images/thumbs/fruit-melon.jpg',
  'images/kid-girl.png',
  'images/thumbs/kid-girl.jpg',
  'images/kid-kite.png',
  'images/thumbs/kid-kite.jpg',
  'images/animal-cat.png',
  'images/thumbs/animal-cat.jpg',
  'images/animal-dog.png',
  'images/thumbs/animal-dog.jpg',
  'images/animal-panda.png',
  'images/thumbs/animal-panda.jpg',
  'images/vehicle-car.png',
  'images/thumbs/vehicle-car.jpg',
  'images/vehicle-plane.png',
  'images/mid-appletree.png',
  'images/thumbs/mid-appletree.jpg',
  'images/mid-fruitfriends.png',
  'images/thumbs/mid-fruitfriends.jpg',
  'images/mid-lake.png',
  'images/thumbs/mid-lake.jpg',
  'images/mid-garden.png',
  'images/thumbs/mid-garden.jpg',
  'images/hard-space.png',
  'images/thumbs/hard-space.jpg',
  'images/hard-dino.png',
  'images/thumbs/hard-dino.jpg',
  'images/nature-house.png',
  'images/thumbs/nature-house.jpg',
  'images/nature-rainbow.png',
  'images/thumbs/nature-rainbow.jpg',
  'images/nature-beach.png',
  'images/thumbs/nature-beach.jpg',
  'images/fantasy-dragon.png',
  'images/thumbs/fantasy-dragon.jpg',
  'images/fantasy-fairy.png',
  'images/thumbs/fantasy-fairy.jpg',
  'images/fantasy-unicorn.png',
  'images/thumbs/fantasy-unicorn.jpg',
  'images/mid-zoo.png',
  'images/thumbs/mid-zoo.jpg',
  'images/mid-playground.png',
  'images/thumbs/mid-playground.jpg',
  'images/mid-firetruck.png',
  'images/thumbs/mid-firetruck.jpg',
  'images/thumbs/vehicle-plane.jpg',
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
    caches.open(CACHE).then((c) => c.addAll(ASSETS).then(() =>
      fetch('audio/manifest.json').then((r) => r.json()).then((m) =>
        c.addAll(['audio/manifest.json', ...Object.values(m).map((f) => 'audio/' + f),
          ...['dog', 'cat', 'cow', 'pig', 'frog', 'sheep', 'duck', 'rooster', 'horse'].map((a) => 'audio/animals/' + a + '.mp3')])).catch(() => {}))
    ).then(() => self.skipWaiting())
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

