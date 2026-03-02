// ============================================================
// SERVICE WORKER — Cadavre Exquis PWA
// Gère le cache et le fonctionnement hors-ligne
// ============================================================

const CACHE_NAME = 'cadavre-exquis-v1';
const CACHE_VERSION = 1;

// Ressources à mettre en cache immédiatement à l'installation
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  // Polices Google (mises en cache à la première visite)
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Mono:wght@300;400;500&family=Crimson+Pro:ital,wght@0,300;0,400;1,300&display=swap',
];

// ============================================================
// INSTALLATION — mise en cache des ressources essentielles
// ============================================================
self.addEventListener('install', event => {
  console.log('[SW] Installation v' + CACHE_VERSION);
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[SW] Mise en cache des ressources essentielles');
        // On met en cache ce qu'on peut, on ignore les erreurs réseau
        return Promise.allSettled(
          PRECACHE_URLS.map(url => cache.add(url).catch(err => {
            console.warn('[SW] Impossible de mettre en cache:', url, err);
          }))
        );
      })
      .then(() => self.skipWaiting())
  );
});

// ============================================================
// ACTIVATION — nettoyage des anciens caches
// ============================================================
self.addEventListener('activate', event => {
  console.log('[SW] Activation');
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames
            .filter(name => name !== CACHE_NAME)
            .map(name => {
              console.log('[SW] Suppression ancien cache:', name);
              return caches.delete(name);
            })
        );
      })
      .then(() => self.clients.claim())
  );
});

// ============================================================
// FETCH — stratégie de cache intelligente
// ============================================================
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Ignore les requêtes non-HTTP (extensions, etc.)
  if (!request.url.startsWith('http')) return;

  // Stratégie : Network First pour les ressources dynamiques
  // Cache First pour les ressources statiques
  
  if (isStaticAsset(url)) {
    // Cache First : icônes, polices, fichiers statiques
    event.respondWith(cacheFirst(request));
  } else {
    // Network First : page principale, contenu
    event.respondWith(networkFirst(request));
  }
});

// ============================================================
// STRATÉGIES DE CACHE
// ============================================================

// Cache First — idéal pour les assets qui ne changent pas
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response('Ressource non disponible hors-ligne', { status: 503 });
  }
}

// Network First — idéal pour la page principale
async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    // Hors-ligne : on sert la version en cache
    const cached = await caches.match(request);
    if (cached) return cached;
    
    // Fallback sur la page principale
    const fallback = await caches.match('/index.html');
    if (fallback) return fallback;
    
    return new Response(offlinePage(), {
      headers: { 'Content-Type': 'text/html; charset=utf-8' }
    });
  }
}

// ============================================================
// UTILITAIRES
// ============================================================

function isStaticAsset(url) {
  return (
    url.pathname.startsWith('/icons/') ||
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com' ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.jpg') ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.woff2')
  );
}

function offlinePage() {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Cadavre Exquis — Hors-ligne</title>
  <style>
    body {
      background: #1a1209; color: #f5ede0;
      font-family: Georgia, serif;
      display: flex; align-items: center; justify-content: center;
      min-height: 100vh; margin: 0; text-align: center; padding: 2rem;
    }
    h1 { font-style: italic; font-size: 2rem; color: #f5ede0; margin-bottom: 1rem; }
    p { color: #8b6b41; font-size: 1.1rem; line-height: 1.6; }
    .glyph { font-size: 3rem; margin-bottom: 1rem; opacity: 0.4; }
  </style>
</head>
<body>
  <div>
    <div class="glyph">✦</div>
    <h1>Vous êtes hors-ligne</h1>
    <p>Reconnectez-vous à Internet pour accéder au Cadavre Exquis.<br>
    Vos sessions locales sont préservées.</p>
  </div>
</body>
</html>`;
}

// ============================================================
// MESSAGES — communication avec l'app principale
// ============================================================
self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_VERSION });
  }
});
