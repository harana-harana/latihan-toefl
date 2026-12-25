/* Service worker Latihan TOEFL: aplikasi tetap bisa dibuka walau sinyal hilang.
   Selalu mengambil versi terbaru dari internet; simpanan hanya dipakai saat offline. */
const VERSI = 'toefl-v1', INTI = ['./', 'index.html', 'config.js', 'style.css', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(INTI)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('toefl-') && x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(x => { if (x.status === 200) { const c = x.clone(); caches.open(VERSI).then(k => k.put(r, c)) } return x }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
