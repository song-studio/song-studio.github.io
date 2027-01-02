// xmoon-version 26 e45a40a4c4ffd5ad
(function updateMessages(version, build) {
  self.addEventListener('message', (event) => {
    const { source, data, ports } = event
    const scope = self.registration.scope
    if (!ports?.[0] || source?.type !== 'window' || !source.url.startsWith(scope)) return
    if (!['xmoon:check', 'xmoon:apply'].includes(data?.type)) return
    const reply = (result) => ports[0].postMessage({ result, version, build })
    event.waitUntil((async () => {
      const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      const tabs = windows.filter((client) => client.url.startsWith(scope))
      const alone = tabs.length === 1 && tabs[0].id === source.id
      if (data.type === 'xmoon:check') return reply(alone ? 'single' : 'multiple')
      if (!alone) return reply('multiple')
      if (source.frameType === 'nested' || data.saved !== true || data.build !== build ||
          data.version !== version || !self.registration.waiting || self.registration.installing)
        return reply('changed')
      await self.skipWaiting()
      reply('accepted')
    })().catch(() => reply('failed')))
  })
})(26,"e45a40a4c4ffd5ad");
const cacheName="xmoon-v1-ddaefcca4ff1f9e0"+"-"+self.registration.scope;
const list=["./THIRD-PARTY.txt","./ai/LaMa-Apache-2.0.txt","./ai/NOTICE.txt","./ai/OpenRAIL-M.txt","./ai/OpenRAIL-Plus.txt","./ai/Qwen-LICENSE.txt","./ai/TAESD-LICENSE.txt","./ai/TAESD-NOTICE.txt","./app.webmanifest","./assets/GLTFExporter-CoN58gbZ.js","./assets/GlbView-CzcyM9Fy.js","./assets/OBJExporter-R3597QgF.js","./assets/ThreeView-BKbQRb0v.css","./assets/ThreeView-Df5s_16D.js","./assets/__vite-browser-external-BIHI7g3E.js","./assets/browser-_UCOGylI.js","./assets/channels-Ch7OVW07.js","./assets/dist-xlDFm6te.js","./assets/esm-CT_RtO23.js","./assets/index-B72DDDqD.js","./assets/index-uWW0tnvL.css","./assets/mesh-CWtCcYpm.js","./assets/office-CtRJ643R.js","./assets/packFiles-usNoqotX.js","./assets/pptxgen.es-DrvyE9OG.js","./icon-192.png","./icon-512.png","./index.html","./moon.svg","./s0.webp","./s1.webp","./s10.webp","./s11.webp","./s12.webp","./s13.webp","./s14.webp","./s2.webp","./s3.webp","./s4.webp","./s5.webp","./s6.webp","./s7.webp","./s8.webp","./s9.webp","./xmoon-sketchup.rbz"];
const version={"./runtime.wasm":"4479bbad00e1d88b","./painter.wasm":"4b884c203b0fa48d","./painter.js":"7b76b222e095b0b2"};
const engineKey=f=>'xmoon-runtime-'+version[f]+'-'+self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(async c=>{await c.addAll(list.map(url=>new Request(url,{cache:self.registration.active?'reload':'no-cache'})));const index=await c.match('./index.html');if(!index||!(await index.text()).includes("<meta name=\"xmoon-version\" content=\"26\" data-build=\"e45a40a4c4ffd5ad\">"))throw Error('工作台版本不一致')})))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('xmoon-v1-')&&k!==cacheName||k.startsWith('xmoon-runtime-')&&!Object.keys(version).map(engineKey).includes(k))&&k.endsWith(self.registration.scope)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;let u=new URL(e.request.url);if(!u.href.startsWith(self.registration.scope))return;let rel='./'+u.href.slice(self.registration.scope.length).split('#')[0].split('?')[0];if(rel==='./')rel='./index.html';if(Object.hasOwn(version,rel)){e.respondWith(caches.open(engineKey(rel)).then(async c=>{let existing=await c.match(rel);if(existing)return existing;let r=await fetch(e.request);if(r.ok)await c.put(rel,r.clone()).catch(()=>{});return r}));return}if(!list.includes(rel))return;e.respondWith(caches.open(cacheName).then(async c=>(await c.match(rel))||fetch(e.request)))})