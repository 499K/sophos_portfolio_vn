/* Service Worker — Sophos Portfolio VN (Online PWA Offline Cache) */
'use strict';

var CACHE_VERSION = 'v2.7.6';
var CACHE_PREFIX = 'sophos-portfolio-vn-';
var CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;

var CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './src/styles/base.css',
  './src/styles/wheel.css',
  './src/styles/catalog.css',
  './src/styles/fusion.css',
  './src/styles/licensing.css',
  './src/styles/network3d.css',
  './src/styles/epp-compare.css',
  './src/styles/license-guide.css',
  './src/data/taxonomy.js',
  './src/data/products-right.js',
  './src/data/products-left.js',
  './src/data/fusion.js',
  './src/data/models/registry.js',
  './src/data/models/01-network-infra.js',
  './src/data/models/02-sync-ep-edr-fw.js',
  './src/data/models/03-ztna-identity.js',
  './src/data/licensing.js',
  './src/data/epp-compare.js',
  './src/components/icons.js',
  './src/components/wheel.js',
  './src/components/drawer.js',
  './src/components/fusion.js',
  './src/components/diagram/diagram-sprites.js',
  './src/components/diagram/diagram-layout.js',
  './src/components/diagram/diagram-inspector.js',
  './src/components/diagram/diagram-engine.js',
  './src/components/licensing.js',
  './src/components/epp-compare.js',
  './src/components/license-guide.js',
  './src/app.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(
        CORE_ASSETS.map(function (assetUrl) {
          return cache.add(new Request(assetUrl, { cache: 'no-cache' })).catch(function () {
            return null;
          });
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return null;
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function networkFirst(request, fallbackUrl) {
  var fetchPromise = request.mode === 'navigate'
    ? fetch(request)
    : fetch(request, { cache: 'no-cache' });
  return fetchPromise.then(function (response) {
    if (response && response.status === 200 && response.type === 'basic') {
      var copy = response.clone();
      caches.open(CACHE_NAME).then(function (cache) {
        cache.put(request, copy);
      });
    }
    return response;
  }).catch(function () {
    return caches.match(request).then(function (cached) {
      if (cached) return cached;
      if (fallbackUrl) return caches.match(fallbackUrl);
      return new Response('Offline cache unavailable', {
        status: 503,
        statusText: 'Service Unavailable',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    });
  });
}

function cacheFirst(request) {
  return caches.match(request).then(function (cached) {
    if (cached) return cached;
    return fetch(request).then(function (response) {
      if (response && response.status === 200 && response.type === 'basic') {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(request, copy);
        });
      }
      return response;
    });
  });
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (!req || req.method !== 'GET') return;

  var url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }

  if (url.origin !== self.location.origin) return;

  var isNavigation = req.mode === 'navigate';
  var isAppShell =
    isNavigation ||
    url.pathname === '/' ||
    url.pathname.slice(-1) === '/' ||
    url.pathname.slice(-5).toLowerCase() === '.html' ||
    url.pathname.slice(-12).toLowerCase() === '.webmanifest' ||
    url.pathname.slice(-6).toLowerCase() === '/sw.js';

  var hasVersionQuery = Boolean(url.searchParams.get('v'));

  if (isAppShell || !hasVersionQuery) {
    event.respondWith(networkFirst(req, isNavigation ? './index.html' : null));
    return;
  }

  event.respondWith(cacheFirst(req));
});
