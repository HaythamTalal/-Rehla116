const V = 'r116-202612200738';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(CORE))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.hostname.indexOf('script.google') > -1 || u.hostname.indexOf('googleusercontent') > -1) return;
  const mine = u.origin === location.origin, lib = /fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com|unpkg\.com|cdn\.jsdelivr\.net/.test(u.hostname);
  if (!mine && !lib) return;
  e.respondWith(caches.open(V).then(c => c.match(r, { ignoreSearch: mine }).then(hit => {
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  })));
});
