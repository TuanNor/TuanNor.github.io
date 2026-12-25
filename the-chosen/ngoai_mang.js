// Giữ game trong máy để chơi khi không có mạng. Chữ và luật: hỏi mạng trước, không có thì lấy bản đã giữ. Tranh và nhạc: có sẵn thì dùng luôn.
const KHO = 'the-chosen-1', LOI = ['./', 'index.html', 'kieu.css', 'manifest.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(KHO).then(async k => { await k.addAll(LOI); const t = await (await k.match('index.html')).text(); await Promise.all([...t.matchAll(/<script src="([^"]+)"/g)].map(m => k.add(m[1]).catch(() => {}))); }).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ds => Promise.all(ds.filter(d => /^the-chosen-/.test(d) && d !== KHO).map(d => caches.delete(d)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || e.request.headers.has('range')) return;
  const giu = r => { if (r.ok && r.status === 200) { const b = r.clone(); caches.open(KHO).then(k => k.put(e.request, b)); } return r; }, tranh = /\.(webp|png|jpg|mp3|woff2)$/.test(u.pathname);
  e.respondWith(tranh ? caches.match(e.request).then(c => c || fetch(e.request).then(giu)) : fetch(e.request).then(giu).catch(() => caches.match(e.request, { ignoreSearch: true }).then(c => c || caches.match('index.html'))));
});
