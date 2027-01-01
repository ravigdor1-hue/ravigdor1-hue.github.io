const CACHE="ravid-assistant-v21-melody-contacts-2.1";
try{importScripts("./icons-192.js","./icons-512.js","./icons-maskable.js")}catch(e){}
const ICONS={"icon-192.png":typeof ICON_192!=="undefined"?ICON_192:null,"icon-512.png":typeof ICON_512!=="undefined"?ICON_512:null,"icon-maskable-512.png":typeof ICON_MASKABLE!=="undefined"?ICON_MASKABLE:null};
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon.svg","./icons-192.js","./icons-512.js","./icons-maskable.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const name=new URL(e.request.url).pathname.split("/").pop();
  if(ICONS[name]){
    const bin=atob(ICONS[name]);const bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    e.respondWith(new Response(bytes,{headers:{"Content-Type":"image/png","Cache-Control":"public, max-age=86400"}}));
    return;
  }
  const isPage=e.request.mode==="navigate"||name===""||name==="index.html";
  if(isPage){
    e.respondWith(fetch(e.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put("./index.html",copy));return res}).catch(()=>caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;
  }).catch(()=>caches.match("./index.html"))));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if("focus" in c)return c.focus()}
    if(clients.openWindow)return clients.openWindow("./index.html");
  }));
});
