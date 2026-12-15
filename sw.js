const V='od-v3',SHELL=['./','index.html','manifest.json','icon-192.png','icon-512.png'],
CDN=['https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);
  for(const u of SHELL){try{await c.add(u)}catch(x){}}
  for(const u of CDN){try{const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r)}catch(x){}}
  self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  const same=u.origin===location.origin,cdn=/(^|\.)(gstatic\.com|jsdelivr\.net|cdnjs\.cloudflare\.com|storage\.googleapis\.com)$/.test(u.host)&&!/firestore|identitytoolkit|securetoken/.test(u.host);
  if(!same&&!cdn)return;
  e.respondWith((async()=>{
    const c=await caches.open(V),m=await c.match(r,{ignoreSearch:same});
    if(same){try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}catch(x){return m||(r.mode==='navigate'&&await c.match('index.html'))||Response.error()}}
    if(m)return m;
    const n=await fetch(r);if(n.ok&&n.type==='cors')c.put(r,n.clone());return n;
  })());
});
