const V="ae-v1",FILES=["./","index.html","logo.jpg","icon-192.png","icon-512.png","manifest.json"],G="https://www.gstatic.com/firebasejs/10.12.2/",LIBS=["firebase-app-compat.js","firebase-auth-compat.js","firebase-firestore-compat.js"].map(x=>G+x);
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(async c=>{await c.addAll(FILES);await Promise.all(LIBS.map(u=>fetch(u,{mode:"no-cors"}).then(r=>c.put(u,r)).catch(()=>{})))}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||!(u.origin===location.origin||u.hostname==="www.gstatic.com"))return;
e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match("index.html"))))});
