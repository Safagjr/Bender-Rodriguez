const CACHE_NAME = 'Bender-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// Instalar el Service Worker y guardar archivos en caché
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activar y limpiar cachés viejos
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Servir desde caché si no hay internet
self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});

// Escuchar notificaciones push (para futuro)
self.addEventListener('push', (e) => {
  const data = e.data ? e.data.json() : { title: 'OrganizaTuDía', body: 'Tienes un recordatorio pendiente' };
  e.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png',
      badge: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png',
      vibrate: [200, 100, 200]
    })
  );
});