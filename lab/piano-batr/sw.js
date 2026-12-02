/* 피아노 BATR: 앱처럼 설치해서 쓰기 위한 서비스 워커. 온라인이면 항상 새 판을 받아 오고, 끊겼을 때만 저장해 둔 판을 쓴다 */
const C = 'piano-batr-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'])).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r && (r.ok || r.type === 'opaque')){ const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)).catch(() => {}); } return r; })
    .catch(() => caches.match(e.request, {ignoreSearch:true}).then(r => r || caches.match('./'))));
});
