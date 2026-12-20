// 아린이 꿈 키우기: 화면 파일은 늘 새로 받고(새 버전 반영), 그림은 저장해 두고 씀
const C='arin-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  const isPage=r.mode==='navigate'||/\.(html|json|js)$/.test(u.pathname)||u.pathname.endsWith('/');
  if(isPage){e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r)));return}
  e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(r,c));return res});return hit||net}));
});
