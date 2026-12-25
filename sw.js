const C='scanner-v1',F=['./','index.html','manifest.json','jspdf.umd.min.js','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
