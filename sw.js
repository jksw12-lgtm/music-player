'use strict';
// Only the player interface is cached. Transfers and audio never enter this cache.
const scope = self.registration.scope;
const prefix = 'music-player:' + scope + ':';
const version = prefix + '11';
const shell = ['index.html?v=11', 'music.css?v=11', 'music.js?v=11', 'icon.png', 'covers.png',
               'manifest.webmanifest', 'icon-192.png', 'icon-512.png'].map(file => new URL(file,scope).href);
self.addEventListener('install',event => {
  event.waitUntil(caches.open(version).then(cache =>
    cache.addAll(shell.map(url => new Request(url,{cache:'reload',redirect:'error'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event => {
  event.waitUntil((async () => {
    for(const key of await caches.keys()) {
      if(key.startsWith(prefix) && key !== version) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event => {
  const r = event.request;
  if(r.method !== 'GET' || r.headers.has('Range')) return;
  // Serve the updated scripts even if Safari reuses the previous document.
  const url=r.url.replace(/\?v=(?:[1-9]|10|11)$/,'');
  const key = url === scope || url === scope+'index.html' ? shell[0] :
    url === scope+'music.css' ? shell[1] : url === scope+'music.js' ? shell[2] : r.url;
  if(!shell.includes(key)) return;
  event.respondWith(caches.open(version).then(async cache => (await cache.match(key)) || fetch(r)));
});
