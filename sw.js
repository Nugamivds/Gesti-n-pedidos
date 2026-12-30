/* Permite abrir la app sin internet. Con internet usa siempre la versión nueva. */
const CACHE="sotocalcos-v1";
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.add(new Request("./",{cache:"reload"}))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==="navigate"?"./":r;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,copy)))}
    return res;
  }).catch(()=>caches.match(key).then(m=>m||Response.error())));
});
