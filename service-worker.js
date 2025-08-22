self.addEventListener('install', (e)=>{
  e.waitUntil(caches.open('break-timer-v1').then(c=>c.addAll([
    './index.html','./manifest.json','./service-worker.js',
    './icons/icon-120.png','./icons/icon-152.png','./icons/icon-167.png',
    './icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'
  ])));
});
self.addEventListener('fetch', (e)=>{
  e.respondWith(caches.match(e.request).then(r=>r || fetch(e.request)));
});
