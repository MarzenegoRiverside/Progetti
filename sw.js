/* Campo Base – service worker
   Quando pubblichi una nuova versione cambia VERSION: l'app mostrerà "Nuova versione disponibile". */
const VERSION = 'cb-v1.0.0';
const RUNTIME = 'cb-runtime';
const SHELL = [
  './', './index.html', './manifest.webmanifest', './bg.jpg',
  './icons/icon-192.png', './icons/icon-512.png', './icons/glyph.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png'
];
// Firestore e Auth gestiscono da soli la cache offline: il service worker non li tocca.
const SKIP = ['firestore.googleapis.com', 'identitytoolkit.googleapis.com', 'securetoken.googleapis.com', 'firebaseinstallations.googleapis.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('cb-v') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (SKIP.includes(url.hostname) || url.hostname.endsWith('firebaseio.com')) return;

  // Pagina: prima la rete (così gli aggiornamenti arrivano), poi la copia offline
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(r => {
        if (r.ok) { const c = r.clone(); caches.open(VERSION).then(ca => ca.put('./index.html', c)); }
        return r;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // File dell'app: prima la cache
  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.match(req, {ignoreSearch: true}).then(c => c || fetch(req).then(r => {
        if (r.ok) { const cl = r.clone(); caches.open(VERSION).then(ca => ca.put(req, cl)); }
        return r;
      }))
    );
    return;
  }

  // Font, SDK Firebase, favicon dei link: cache e aggiornamento in background
  if (url.hostname.endsWith('gstatic.com') || url.hostname === 'fonts.googleapis.com' || url.hostname === 'www.google.com') {
    e.respondWith(caches.open(RUNTIME).then(async ca => {
      const hit = await ca.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') ca.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
