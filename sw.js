/* Yugo 45 service worker: caches the game so it works offline.
   To push an update to players, change CACHE (e.g. yugo45-v10) and re-upload. */
const CACHE='yugo45-v10';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-192.png','./icons/maskable-512.png','./icons/apple-touch-icon.png','./icons/favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{
      if(res&&res.ok&&new URL(r.url).origin===self.location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}
      return res;
    }).catch(()=>hit||(r.mode==='navigate'?caches.match('./index.html'):Response.error()));
    return hit||net;
  }));
});
