// Guarda só a "casca" (esta página, ícones e config) para abrir na hora, mesmo com internet lenta.
// O painel em si continua no Google Apps Script: nada de dados é guardado aqui.
var V = 'casca-v1', ARQ = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(ARQ); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // config.js sempre da rede primeiro (para mudanças de URL valerem), o resto do cache primeiro
  var rede = /config\.js$/.test(e.request.url);
  e.respondWith(rede ? fetch(e.request).catch(function () { return caches.match(e.request); })
                     : caches.match(e.request).then(function (r) { return r || fetch(e.request); }));
});
