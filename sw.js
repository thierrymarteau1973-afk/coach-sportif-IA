const CACHE_NAME = 'coach-sportif-ia-v17';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css?v=17',
  './icons/icon.svg?v=9',
  './icons/icon-192.png?v=9',
  './icons/icon-512.png?v=9',
  './icons/icon-maskable-512.png?v=9',
  './js/app.js?v=17',
  './js/storage.js',
  './js/voice.js',
  './js/voice-commands.js',
  './js/ambient-music.js',
  './js/generator.js',
  './js/timer.js',
  './js/data/mental.js',
  './js/data/pilates.js',
  './js/data/strength.js',
  './js/data/stretching.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) {
    // Les modèles ONNX Piper sont stockés nativement dans OPFS par vits-web : ne pas les dupliquer dans le cache SW
    if (url.hostname.includes('huggingface.co') || url.pathname.endsWith('.onnx')) {
      return;
    }
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Network-first avec revalidation pour obtenir immédiatement les nouvelles mises à jour en ligne,
  // et bascule 100 % hors ligne sur le cache local si pas de réseau
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
