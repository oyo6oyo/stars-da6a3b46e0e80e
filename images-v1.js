const base=new URL(self.registration.scope),pool='miraland-image-'+base.pathname+'-v1';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname)||r.headers.has('range'))return;
 const file=u.pathname.slice(base.pathname.length);
 if(!/^(folio|hd|lite|trip)\/[\w.-]+\.(webp|jpg|png)$/.test(file)||r.destination!=='image')return;
 e.respondWith((async()=>{
  let cache;try{cache=await caches.open(pool);if(!['reload','no-cache'].includes(r.cache)){const hit=await cache.match(r);if(hit)return hit}}catch{}
  const res=await fetch(r);
  if(cache&&res.ok&&res.status===200&&/^image\//.test(res.headers.get('Content-Type')||'')){
   try{await cache.put(r,res.clone());const keys=await cache.keys();await Promise.all(keys.slice(0,Math.max(0,keys.length-65)).map(k=>cache.delete(k)))}catch{}
  }
  return res
 })())
});