'use strict';
// Only the player interface is cached. Transfers and audio never enter this cache.
const scope = self.registration.scope;
const prefix = 'music-player:' + scope + ':';
const version = prefix + '13';
const shell = ['index.html?v=13', 'music.css?v=13', 'music.js?v=13', 'icon.png?v=12', 'covers.png',
               'manifest.webmanifest?v=12', 'icon-192.png?v=12', 'icon-512.png?v=12'].map(file => new URL(file,scope).href);
// Keep older Home Screen links on the same app and reuse only known shell files.
const routes = new Map(shell.map(key => [key.split('?')[0],key]));
routes.set(scope,shell[0]);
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
  const url=r.url.replace(/\?v=(?:[1-9]|1[0-3])$/,'');
  const key=routes.get(url);
  if(!key) return;
  event.respondWith(caches.open(version).then(async cache => (await cache.match(key)) || fetch(r)));
});
