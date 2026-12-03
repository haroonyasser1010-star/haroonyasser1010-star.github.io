const CACHE="hasr-v5";
const SHELL=["./app.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png","./fonts/fonts.css","./fonts/plex-sans-var-latin.woff2","./fonts/plex-sans-arabic-400-arabic.woff2","./fonts/plex-sans-arabic-500-arabic.woff2","./fonts/plex-sans-arabic-600-arabic.woff2","./fonts/plex-sans-arabic-700-arabic.woff2","./fonts/ubuntu-sans-mono-400700-latin.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
if(u.pathname.endsWith("/")||u.pathname.endsWith("/index.html"))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match("./app.html"))))});
