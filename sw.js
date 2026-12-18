// Rekap Jualan: supaya aplikasi tetap bisa dibuka saat offline atau sinyal jelek.
// File aplikasi: ambil versi terbaru dari internet dulu (maks. 4 detik), kalau gagal pakai salinan tersimpan.
// Font: pakai salinan tersimpan kalau ada.
// Catatan jualan tidak pernah lewat sini; datanya tetap di localStorage browser.
const CACHE = 'rekap-jualan-v1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const keep = (req, res) => {
  if (res && (res.ok || res.type === 'opaque')) {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy));
  }
  return res;
};

const fromCache = req =>
  caches.match(req, { ignoreSearch: true })
    .then(m => m || (req.mode === 'navigate' ? caches.match('index.html') : undefined));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    const net = fetch(req).then(res => keep(req, res));
    const slow = new Promise(r => setTimeout(r, 4000)).then(fromCache);
    e.respondWith(
      Promise.race([net.catch(() => fromCache(req)), slow.then(m => m || net)])
        .then(res => res || net)
        .catch(() => fromCache(req))
        .then(res => res || new Response('Sedang offline dan aplikasi belum pernah dibuka di perangkat ini.', {
          status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        }))
    );
    return;
  }

  if (url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com') {
    e.respondWith(
      caches.match(req).then(m => m || fetch(req).then(res => keep(req, res)))
        .catch(() => new Response('', { status: 503 }))
    );
  }
});
