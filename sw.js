// Simpan app dalam peranti supaya boleh dibuka tanpa internet.
// Versi baharu dimuat turun di latar belakang dan muncul pada pembukaan seterusnya.
const P='rekod-bacaan-',C=P+'v1';
const F=['manifest.webmanifest','lexend.woff2','icon-192.png','icon-512.png','icon-180.png','logo.png','logo-penuh.png'];
const skrip=t=>(t.match(/src="(awan\.js[^"]*)"/)||[])[1];
// awan.js yang sepadan disimpan dahulu, barulah halaman ditukar
async function halaman(s){const c=await caches.open(C),t=await s.clone().text(),b=skrip(t),l=await c.match('./'),a=l&&skrip(await l.text());
 if(b&&!await c.match(b))await c.add(b);
 for(const k of await c.keys()){const u=new URL(k.url);if(u.pathname.endsWith('/awan.js')&&![a,b].includes('awan.js'+u.search))await c.delete(k)}
 await c.put('./',s)}
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>fetch('./',{cache:'no-cache'})).then(s=>{if(!s.ok)throw 0;return halaman(s)}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(u.searchParams.has('semak'))return; // semakan versi terus ke internet
 const nav=r.mode==='navigate',key=nav?'./':r;
 const net=fetch(nav?'./':r,{cache:'no-cache'}).then(async s=>{if(s.ok){if(nav)await halaman(s.clone());else await(await caches.open(C)).put(key,s.clone())}return s});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(key)).then(m=>m||net));
});
