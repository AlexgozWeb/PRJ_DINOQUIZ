/* Service Worker di Dino Quiz! per funzionamento completo offline */
const CACHE_NAME = 'dino-quiz-v11';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './qrcode-dinoquiz.png',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './images-config.js',
  './questions.js',
  './audio/bg-music.mp3',
  // 12 scene WebP
  './images/scenes/egg.webp',
  './images/scenes/fly.webp',
  './images/scenes/food.webp',
  './images/scenes/green.webp',
  './images/scenes/longneck.webp',
  './images/scenes/sleep.webp',
  './images/scenes/stegosaurus.webp',
  './images/scenes/tech.webp',
  './images/scenes/trex.webp',
  './images/scenes/triceratops.webp',
  './images/scenes/velociraptor_cosciotto.webp',
  './images/scenes/water.webp',
  // 13 icone oggetti
  './images/items/cosciotti.png',
  './images/items/cuccioli.svg',
  './images/items/cuori.svg',
  './images/items/fiori.svg',
  './images/items/foglie.svg',
  './images/items/impronte.svg',
  './images/items/mele.svg',
  './images/items/nuvole.svg',
  './images/items/ossa.svg',
  './images/items/pesci.svg',
  './images/items/stelle.svg',
  './images/items/uova.svg',
  './images/items/vulcani.svg',
  // 5 mani cartoon per pulsanti 1-5
  './images/hands/1.svg',
  './images/hands/2.svg',
  './images/hands/3.svg',
  './images/hands/4.svg',
  './images/hands/5.svg',
  // 20 scene animate Sinistra / Destra (WebP 16:9)
  './images/lr/brachio_food.webp',
  './images/lr/dino_clean.webp',
  './images/lr/dino_cold.webp',
  './images/lr/dino_danger.webp',
  './images/lr/dino_fast.webp',
  './images/lr/dino_hot.webp',
  './images/lr/dino_light.webp',
  './images/lr/dino_rain.webp',
  './images/lr/dino_size.webp',
  './images/lr/dino_strong.webp',
  './images/lr/dino_tall.webp',
  './images/lr/dino_world.webp',
  './images/lr/egg_mom.webp',
  './images/lr/plesiosaur_home.webp',
  './images/lr/pterodactyl_home.webp',
  './images/lr/sleep_time.webp',
  './images/lr/stego_grow.webp',
  './images/lr/trex_food.webp',
  './images/lr/trex_grow.webp',
  './images/lr/triceratops_food.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

async function respondWithRangeFromCache(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request.url, { ignoreSearch: true });
  if (!cached) return Response.error();

  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) return cached;

  const buffer = await cached.arrayBuffer();
  const total = buffer.byteLength;
  const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
  if (!match) return cached;

  const start = match[1] ? parseInt(match[1], 10) : 0;
  const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
  if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` }
    });
  }

  const chunk = buffer.slice(start, end + 1);
  return new Response(chunk, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
      'Accept-Ranges': 'bytes',
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': String(chunk.byteLength)
    }
  });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Supporto Range requests offline (es. audio/bg-music.mp3)
  if (request.headers.has('range')) {
    event.respondWith(
      fetch(request).catch(() => respondWithRangeFromCache(request))
    );
    return;
  }

  // Navigazione e file di codice/config: network-first con fallback a cache
  const isCodeOrNav =
    request.mode === 'navigate' ||
    /\.(html|js|json)$/i.test(url.pathname) ||
    url.pathname.endsWith('/');

  if (isCodeOrNav) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request, { ignoreSearch: true }).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // Immagini, icone e audio: cache-first con aggiornamento in background
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
