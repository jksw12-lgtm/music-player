'use strict';
// Only the player interface is cached. Transfers and audio never enter this cache.
const scope = self.registration.scope;
const prefix = 'music-player:' + scope + ':';
const version = prefix + '3';
const shell = ['index.html', 'music.css', 'music.js', 'icon.png', 'covers.png',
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
  const key = r.url === scope ? shell[0] : r.url;
  if(!shell.includes(key)) return;
  event.respondWith(caches.open(version).then(async cache => (await cache.match(key)) || fetch(r)));
});
