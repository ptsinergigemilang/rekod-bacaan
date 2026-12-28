// Versi terkini dari internet diutamakan; salinan dalam peranti digunakan apabila tiada internet.
const C='pengurusan-guru-v1',F=['./','app.js?v=1','manifest.webmanifest','lexend.woff2','logo.png','surat.js','logo-penuh.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pengurusan-guru-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;const k=r.mode==='navigate'?'./':r;
 e.respondWith(fetch(k,{cache:'no-cache'}).then(async s=>{if(s.ok)await(await caches.open(C)).put(k,s.clone());return s}).catch(async x=>{const m=await(await caches.open(C)).match(k);if(m)return m;throw x}))});
