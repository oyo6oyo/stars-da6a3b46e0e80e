// Only byte-counted public stills from this release. No navigation, photos, media files or arbitrary URLs.
const root=new URL(self.registration.scope),prefix='miraland-image-'+root.pathname+'-',pool=prefix+'v2-d9b4870427fe';
const files=new Map(Object.entries({"assets/back.png":4391877,"assets/chase.jpg":188450,"assets/front.png":4236080,"assets/look.jpg":178874,"assets/rain.jpg":311879,"folio/field7.jpg":330014,"folio/full30.webp":418450,"folio/full31.webp":582206,"folio/full32.webp":1061604,"folio/full33.webp":1570154,"folio/full34.webp":1668976,"folio/lake-seasons.webp":720802,"folio/momo25.webp":66472,"folio/new20.jpg":628925,"folio/new21.jpg":728658,"folio/new22.jpg":847799,"folio/new23.jpg":426328,"folio/new24.jpg":826426,"folio/new25.jpg":3936878,"folio/new26.jpg":335183,"folio/new27.jpg":4183838,"folio/new28.jpg":717731,"folio/new29.jpg":3502747,"folio/p0.webp":210292,"folio/p1.webp":206320,"folio/p10.webp":310448,"folio/p11.webp":286396,"folio/p12.webp":174706,"folio/p13.webp":295022,"folio/p14.webp":281104,"folio/p15.webp":168684,"folio/p16.webp":111126,"folio/p17.webp":147192,"folio/p18.webp":45038,"folio/p19.webp":112070,"folio/p2.webp":178122,"folio/p20.webp":595282,"folio/p21.webp":224742,"folio/p22.webp":261806,"folio/p23.webp":400648,"folio/p24.webp":1075842,"folio/p3.webp":177262,"folio/p4.webp":235530,"folio/p5.webp":243126,"folio/p6.webp":142718,"folio/p7.webp":250824,"folio/p8.webp":178150,"folio/p9.webp":238684,"folio/t0.webp":18520,"folio/t1.webp":17084,"folio/t10.webp":18576,"folio/t11.webp":19210,"folio/t12.webp":14502,"folio/t13.webp":21508,"folio/t14.webp":23724,"folio/t15.webp":29088,"folio/t16.webp":10394,"folio/t17.webp":16834,"folio/t18.webp":22264,"folio/t19.webp":37296,"folio/t2.webp":16310,"folio/t3.webp":15044,"folio/t4.webp":18924,"folio/t5.webp":20918,"folio/t6.webp":14900,"folio/t7.webp":16752,"folio/t8.webp":15880,"folio/t9.webp":18240,"folio/wisteria.webp":637750,"hd/25.webp":345804,"hd/27.webp":376166,"hd/29.webp":308382,"hd/30.webp":328274,"hd/31.webp":195732,"hd/32.webp":499980,"hd/33.webp":556102,"hd/34.webp":637782,"lite/15.webp":193698,"lite/16.webp":62480,"lite/17.webp":82336,"lite/18.webp":122120,"lite/19.webp":320432,"lite/20.webp":193288,"lite/21.webp":257048,"lite/22.webp":266830,"lite/23.webp":106158,"lite/24.webp":267930,"lite/25.webp":120838,"lite/26.webp":158794,"lite/27.webp":141576,"lite/28.webp":205572,"lite/29.webp":113810,"lite/cover.webp":127184,"lite/map.webp":431562,"lite/t20.webp":13162,"lite/t21.webp":10372,"lite/t22.webp":11038,"lite/t23.webp":5104,"lite/t24.webp":12454,"lite/t25.webp":6312,"lite/t26.webp":7972,"lite/t27.webp":8128,"lite/t28.webp":8722,"lite/t29.webp":6020,"trip/1.webp":660898,"trip/2.webp":1469956,"trip/3.webp":883508,"trip/4.webp":1000128,"trip/autumn.jpg":678201,"trip/florawish-lane.webp":999932,"trip/player-autumn.webp":1008770,"trip/player-spring.webp":191888,"trip/player-summer.webp":953046,"trip/player-winter.webp":131024,"trip/spring.jpg":896758,"trip/summer.jpg":680963,"trip/winter.jpg":666898,"trip/wishfield.jpg":485547,"daily/lens01.webp":387294,"daily/lens02.webp":440742,"daily/lens03.webp":456042,"daily/lens04.webp":1175854,"daily/lens05.webp":749486,"daily/lens06.webp":743020,"daily/lens07.webp":213316,"daily/lens08.webp":170820,"daily/lens09.webp":332656,"daily/lens10.webp":291366,"daily/lens11.webp":303318,"daily/lens12.webp":119432,"daily/lens13.webp":665842,"daily/lens14.webp":218998,"daily/lens15.webp":141404,"daily/lens16.webp":484310,"daily/lens17.webp":395538,"daily/lens18.webp":164076,"daily/lens19.webp":1157040,"daily/lens20.webp":273024,"daily/lens21.webp":679458,"daily/lens22.webp":584962,"daily/lens23.webp":409754,"daily/lens24.webp":831938,"daily/lens25.webp":818212}));
const maxBytes=24*1024*1024,maxCount=48;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 try{
  const names=await caches.keys();
  await Promise.all(names.filter(k=>k.startsWith(prefix)&&k!==pool&&/^(v1|v2-[a-f\d]{12})$/.test(k.slice(prefix.length))).map(k=>caches.delete(k)));
 }catch{}
 await self.clients.claim()
})()));
function path(url){
 const u=new URL(url);
 if(u.origin!==root.origin||!u.pathname.startsWith(root.pathname)||u.username||u.password)return '';
 const s=u.pathname.slice(root.pathname.length);
 if(!files.has(s)||(u.search&&!(s==='folio/p14.webp'&&u.search==='?v=maple')))return '';
 return s
}
function valid(res,s){
 if(!res||res.status!==200||res.redirected||res.type!=='basic'||path(res.url)!==s)return false;
 const type=res.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase();
 const cc=res.headers.get('Cache-Control')||'';
 return type===({webp:'image/webp',png:'image/png',jpg:'image/jpeg'})[s.split('.').pop()]&&
  !/\b(no-store|private|no-cache)\b/i.test(cc)&&!res.headers.has('Content-Range')&&
  !/(?:\*|cookie|authorization)/i.test(res.headers.get('Vary')||'')
}
let pending=Promise.resolve();
async function persist(cache,req,res,s){
 const payload=await res.arrayBuffer();
 if(payload.byteLength!==files.get(s))return;
 const h=new Headers(res.headers);
 for(const k of ['Content-Encoding','Transfer-Encoding'])h.delete(k);
 h.set('Content-Length',String(payload.byteLength));
 const put=async()=>{
  const all=await cache.keys();let count=1,total=files.get(s);
  for(const r of all.reverse()){
    const k=path(r.url);
    if(!k||r.url===req.url||count+1>maxCount||total+files.get(k)>maxBytes)await cache.delete(r);
    else{total+=files.get(k);count++}
  }
  const store=()=>cache.put(req,new Response(payload,{status:200,headers:h}));
  try{await store()}catch(e){
   if(e.name!=='QuotaExceededError')return;
   const others=await cache.keys();
   for(const r of others.slice(0,Math.ceil(others.length/2)))await cache.delete(r);
   await store()
  }
 };
 pending=pending.then(put,put).catch(()=>{});await pending
}
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||req.destination!=='image'||req.cache==='no-store'||req.headers.has('range')||req.headers.has('authorization'))return;
 const s=path(req.url);if(!s)return;
 let work;
 const answer=(async()=>{
  let cache,hit;
  try{
   cache=await caches.open(pool);hit=await cache.match(req);
   if(hit&&Number(hit.headers.get('Content-Length'))!==files.get(s)){await cache.delete(req);hit=null}
   if(hit&& !['reload','no-cache'].includes(req.cache))return hit
  }catch{}
  let res;
  try{res=await fetch(req)}catch(err){if(hit)return hit;throw err}
  if(hit&&(res.status>=500||res.status===408||res.status===429))return hit;
  if(cache&&valid(res,s))work=persist(cache,req,res.clone(),s).catch(()=>{});
  return res
 })();
 e.respondWith(answer);
 e.waitUntil(answer.then(()=>work,()=>{}))
});