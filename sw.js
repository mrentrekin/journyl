// Always check with the server for the app's own code, styles and data, so an update
// shows on the next visit instead of waiting out the browser cache. Images and sounds
// are left to the normal cache.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode !== 'navigate' && !/\.(js|css|json|html|webmanifest)$/.test(url.pathname)) return;
  e.respondWith(fetch(req, { cache: 'no-cache' }).catch(() => fetch(req)));
});
