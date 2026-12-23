// Service worker: guarda una copia de los juegos para jugar sin internet.
// Cuando cambiamos algo, subimos el número de VERSION para que se actualice.
const VERSION = 'juegos-locos-v34';
const ARCHIVOS = [
  './',
  './index.html',
  './manifest.json',
  './iconos/icono-192.png',
  './iconos/icono-512.png',
  './iconos/apple-touch-icon.png',
  './rompe-ladrillos/index.html',
  './rompe-ladrillos/icono.svg',
  './cuida-al-bebe/index.html',
  './cuida-al-bebe/icono.svg',
  './guardian-de-llamas/index.html',
  './guardian-de-llamas/icono.svg',
  './cocina-de-pepe/index.html',
  './cocina-de-pepe/icono.svg',
  './calcetin-navideno/index.html',
  './calcetin-navideno/icono.svg',
  './calcetin-navideno/celebracion.jpg',
  './ninos-al-colegio/index.html',
  './ninos-al-colegio/icono.svg',
  './embolille/index.html',
  './embolille/icono.svg',
  './embolille/lilita-one.woff2',
  './embolille/baloo-2.woff2'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((claves) => Promise.all(claves.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Primero intenta internet (para tener la última versión); si falla, usa la copia guardada.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((resp) => {
        const copia = resp.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copia));
        return resp;
      })
      .catch(() => caches.match(e.request))
  );
});
