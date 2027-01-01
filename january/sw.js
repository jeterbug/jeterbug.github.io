// Network first, so updates show right away. The saved copy is only for when there's no connection.
const C='january-2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','apple-touch-icon.png','nunito.woff2','fraunces.woff2'])));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('january-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const page=e.request.mode==='navigate',key=page?'./':e.request;
  e.respondWith(fetch(page?u.href:e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,x)));}return r;}).catch(()=>caches.match(key).then(r=>r||Response.error())));
});
