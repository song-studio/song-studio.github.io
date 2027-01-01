// Retire the former editor cache on the web only. Preserve projects and existing tabs.
self.addEventListener('install', e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const key of await caches.keys()){
   if(key.startsWith('xmoon-v1-') && key.endsWith(self.registration.scope)) await caches.delete(key)
 }
 await self.registration.unregister()
})()))
