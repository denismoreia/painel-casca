// Casca Android do Sistema Meta Google (opcional) — Versão 1.1 (12/12/2026 13:19)
// Histórico (da mais nova para a mais antiga):
//   1.1 - 12/12/2026 13:19 - index.html e config.js sempre da rede primeiro (atualizações valem na hora); cache v2.
//   1.0 - 11/12/2026 - Primeira versão.
// Guarda só a "casca" para abrir mesmo com internet lenta. O painel continua no Google Apps Script; nenhum dado é guardado aqui.
var V = 'casca-v2', ARQ = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(ARQ); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  var rede = e.request.mode === 'navigate' || /(config\.js|index\.html)$/.test(u.pathname) || u.pathname.slice(-1) === '/';
  e.respondWith(rede
    ? fetch(e.request).then(function (r) { var c = r.clone(); caches.open(V).then(function (ch) { ch.put(e.request, c); }); return r; }).catch(function () { return caches.match(e.request).then(function (r) { return r || caches.match('index.html'); }); })
    : caches.match(e.request).then(function (r) { return r || fetch(e.request); }));
});
