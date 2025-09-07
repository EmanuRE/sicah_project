const CACHE_NAME = 'sicah-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './css/fontanero.css',

  './js/global.js',
  './js/app.js',
  './js/captura.js',
  './js/sync.js',
  './js/ui.js',

  './offline_db/indexeddb.js',

  './components/header.html',
  './components/lectura-card.html',

  'https://fonts.googleapis.com/css2?family=Montserrat:wght@600&family=Roboto:wght@400;500&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

// Instalar y cachear todo
self.addEventListener('install', (event) => {
  console.log('🛠️ Instalando Service Worker');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('📦 Archivos cacheados');
        return cache.addAll(urlsToCache);
      })
      .catch(err => console.error('❌ Fallo al cachear durante instalación:', err))
  );
});

// Activar y eliminar versiones anteriores
self.addEventListener('activate', (event) => {
  console.log('✅ Service Worker activado');
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('🧹 Eliminando cache antigua:', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
});

// Interceptar todas las peticiones
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
      .catch(err => {
        console.warn('📡 Sin conexión. Sirviendo copia en cache:', event.request.url);
        // Como fallback offline, solo devolvemos index.html
        return caches.match('./index.html');
      })
  );
});
