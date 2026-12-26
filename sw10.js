const VERSION='akinti10-kipir-d202364589f7',ASSETS=["ak192.png", "ak512.png", "app.webmanifest", "bg0.js", "bg1.js", "bg2.js", "bg3.js", "bg4.js", "bg5.js", "coach11.js", "dive10.js", "gok.webp", "hub11.js", "index.html", "lab10.js", "log10.js", "mirror10.js", "motion10.js", "ocean10.js", "peer11.js", "sinif.js", "studio10.js", "world11.js"];
const base=self.registration.scope,home=base+'index.html',known=new Set(ASSETS.map(x=>base+x));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(VERSION);
 await c.addAll(ASSETS.map(k=>new Request(base+k,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const k of await caches.keys())if(k.startsWith('akinti10-')&&k!==VERSION)await caches.delete(k)
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!u.href.startsWith(base))return;
 u.hash='';u.search='';
 const key=u.href===base?home:u.href;
 if(!known.has(key))return;
 e.respondWith((async()=>{const c=await caches.open(VERSION);return await c.match(key)||fetch(e.request)})())
});
self.addEventListener('message',e=>{if(e.data==='check'&&e.ports[0])e.waitUntil((async()=>{
 const c=await caches.open(VERSION);
 const all=await c.keys();
 e.ports[0].postMessage(ASSETS.every(p=>all.some(f=>f.url===base+p)))
})())});
