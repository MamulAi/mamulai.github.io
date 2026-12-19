// MamulAI service worker: makes the personal page installable, works offline with the last copy,
// and shows push notifications sent by the engine.
const CACHE = 'mamulai-v2';
const SHELL = ['/cabinet.html', '/img/icon-192.png', '/img/badge-96.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Network first, so subscribers always see fresh data; the cached copy only when offline.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })
    // offline: the cached copy of that same page; only the personal page falls back to its last copy
    .then(hit => hit || (e.request.mode === 'navigate' && url.pathname.startsWith('/cabinet') ? caches.match('/cabinet.html') : Response.error()))));
});

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'MamulAI', {
    body: d.body || '',
    icon: '/img/icon-192.png',
    badge: '/img/badge-96.png',
    tag: d.tag || undefined,
    data: { url: d.url || '/cabinet.html' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/cabinet.html';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(wins => {
    for (const w of wins) if (w.url.includes('/cabinet.html') && 'focus' in w) return w.focus();
    return self.clients.openWindow(url);
  }));
});
