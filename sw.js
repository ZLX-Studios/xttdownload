/* XTT. If you're reading the source, congrats, you curious soul. */
/* Service worker: so download.xtt.one still shows something pretty when the signal wanders off. */
/* Bump the version when you want every cache yeeted. */
'use strict';

var CACHE = 'xttdownload-v3';
var PRECACHE = ['/', '/offline.html', '/public/', '/public/direct:play/', '/public/direct:sunset/', '/public/direct:docs/', '/install/'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      /* cache.addAll is all-or-nothing and one 404 would break the whole install,
         so precache each URL on its own and shrug off failures */
      return Promise.all(PRECACHE.map(function (url) {
        return cache.add(url).catch(function () { /* things happen */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        return name === CACHE ? null : caches.delete(name);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;

  /* only GET, only same-origin — cross-origin (Archive, PeerJS, CDNs)
     is somebody else's problem and we don't touch that stuff */
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    /* pages: network-first so fresh deploys win,
       then the cached copy, then the stylized OFFLINE screen */
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (cached) {
          return cached || caches.match('/offline.html');
        });
      })
    );
    return;
  }

  /* everything else same-origin: cache-first, fill the cache on the way through */
  event.respondWith(
    caches.match(req).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      });
    })
  );
});
