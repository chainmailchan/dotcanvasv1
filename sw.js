// Network first, so each published change reaches the phone on the next open.
// Falls back to the cached copy when offline.
var CACHE = 'goals-v1';
var CORE = ['./', 'index.html', 'manifest.webmanifest', 'fonts/space-grotesk.woff2', 'fonts/jetbrains-mono.woff2',
  'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.slice(-11) === 'version.txt') return;
  e.respondWith(new Promise(function (resolve) {
    var done = false;
    function fromCache() {
      if (done) return; done = true;
      caches.match(req, { ignoreSearch: true }).then(function (r) {
        resolve(r || (req.mode === 'navigate' ? caches.match('index.html') : fetch(req)));
      });
    }
    var timer = setTimeout(fromCache, 4000);
    fetch(req, { cache: 'no-cache' }).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      clearTimeout(timer);
      if (!done) { done = true; resolve(res); }
    }, function () { clearTimeout(timer); fromCache(); });
  }));
});
