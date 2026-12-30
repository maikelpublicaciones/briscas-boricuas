const CACHE='bb-v192'
const FILES=['mesas/clasica.webp','mesas/clasica-alta.webp','mesas/clasica-ancha.webp','index.html','peer.js','premios.js','album.js','baraja-4.js','baraja-11.js','baraja-12.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','icon-maskable.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bb-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin)return
 const inicio=new URL('./',self.location).pathname
 const key=e.request.mode==='navigate'&&(u.pathname===inicio||u.pathname===inicio+'index.html')?'index.html':e.request
 e.respondWith(fetch(e.request,e.request.mode==='navigate'?undefined:{cache:'no-cache'}).then(r=>{
  if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,copy)))}
  return r
 }).catch(async()=>(await caches.match(key,{ignoreSearch:true}))||Response.error()))
})
