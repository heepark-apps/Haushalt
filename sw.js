/* © 2026 Moki 가계부. Alle Rechte vorbehalten. 허락 없이 복사·배포 금지. Siehe LICENSE. */
const C="haushalt-v57";
const FILES=["./","index.html","i18n-ko.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png","notebook.css","minimal.css","fonts/fonts.css"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  const u=new URL(e.request.url),own=u.origin===location.origin&&!/\/(fonts|lib)\/.+\.(woff2|js)$/.test(u.pathname);
  e.respondWith((own?fetch(e.request.url,{cache:"no-cache"}):fetch(e.request)).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
