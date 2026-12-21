// เปิดหน้าเว็บได้แม้เน็ตหลุด: ใช้ของใหม่จากเน็ตก่อน ถ้าไม่ได้จึงใช้ที่เก็บไว้
var C='nywheel-1';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.add('./')}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(function(r){if(r.ok){var k=r.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(e.request,k)}))}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||(e.request.mode==='navigate'?caches.match('./'):Response.error())})}));
});
