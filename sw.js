// Network first, cached copy of the page when offline. Data always comes live from AniList.
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('np1').then(c=>c.addAll(['./'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('np1').then(x=>x.put('./',c));return r}).catch(()=>caches.match('./')))});
