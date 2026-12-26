/* Gemmer appen på telefonen, så den åbner uden internet. En ny udgave hentes i baggrunden og vises, næste gang appen åbnes */
const NAVN = 'duelighed-ec8eace6ecf5', FILER = ['./', 'manifest.webmanifest', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAVN).then(c => c.addAll(FILER.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(K => Promise.all(K.filter(k => k.startsWith('duelighed-') && k !== NAVN).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), rod = new URL('./', self.location);
  if (e.request.method !== 'GET' || u.origin !== rod.origin || !u.pathname.startsWith(rod.pathname)) return;
  const side = u.pathname === rod.pathname || u.pathname === rod.pathname + 'index.html';
  e.respondWith(caches.open(NAVN).then(c => c.match(side ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
