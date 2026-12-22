// Simpan app dalam peranti supaya boleh dibuka tanpa internet.
// Versi baharu dimuat turun di latar belakang dan muncul pada pembukaan seterusnya.
const P='rekod-bacaan-',C=P+'v1';
const F=['./','manifest.webmanifest','lexend.woff2','icon-192.png','icon-512.png','icon-180.png','logo.png','logo-penuh.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(new URL(r.url).searchParams.has('semak'))return; // semakan versi terus ke internet
 const key=r.mode==='navigate'?'./':r;
 const net=fetch(r.mode==='navigate'?'./':r,{cache:'no-cache'}).then(async s=>{if(s.ok){const c=await caches.open(C);await c.put(key,s.clone())}return s});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(key)).then(m=>m||net));
});
