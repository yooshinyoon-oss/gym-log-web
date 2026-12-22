/* 인터넷이 되면 항상 최신 파일, 안 되면(또는 4초 넘게 느리면) 저장해 둔 파일로 열기 */
const C='gymlog-web',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  const key=r.mode==='navigate'?self.registration.scope:r;
  const net=fetch(r.mode==='navigate'?new Request(u.href,{cache:'no-cache',credentials:'same-origin'}):r).then(async s=>{if(s.ok){const c=await caches.open(C);await c.put(key,s.clone());}return s;});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);if(!old)return net;
    return Promise.race([net.then(s=>s.ok?s:old).catch(()=>old),new Promise(k=>setTimeout(()=>k(old),4000))]);})());});
