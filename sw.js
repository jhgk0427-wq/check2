// 체크 화면을 폰에 저장해 두고, 연결이 없으면 저장된 것을 보여 줍니다. 물품 목록은 저장하지 않습니다.
var NAME = 'check-v3', PAGE = './';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(NAME).then(function (c) { return c.add(new Request(PAGE, { cache: 'reload' })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('check-') === 0 && n !== NAME; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  var net = fetch(e.request).then(function (r) {
    if (r.ok) { var copy = r.clone(); caches.open(NAME).then(function (c) { c.put(PAGE, copy); }); }
    return r;
  });
  e.respondWith(caches.match(PAGE).then(function (hit) {
    if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
    return net;
  }));
});
