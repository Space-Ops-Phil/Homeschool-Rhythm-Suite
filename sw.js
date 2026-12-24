self.addEventListener('install', e => { e.waitUntil(caches.open('rhythm-v1').then(c => c.addAll(['./homeschool-rhythm-suite.html', './manifest.json']))); });
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); });
