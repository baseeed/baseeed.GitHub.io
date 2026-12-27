const C='music-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(['./','data.txt','https://cdn.jsdelivr.net/gh/millkivey/liquid-glass@1/dist/liquid-glass.min.js'].map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
const page=r.mode==='navigate'||u.pathname.endsWith('data.txt'),stat=/jsdelivr|fonts\.(googleapis|gstatic)/.test(u.host)||r.destination==='image';
if(!page&&!stat)return;const key=page?u.origin+u.pathname:r;
const net=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(key,y))}return x});
e.respondWith(page?net().catch(()=>caches.match(key)):caches.match(key).then(h=>h||net()))});
