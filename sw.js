const C='meusdias-v14';
const FILES=['/','/index.html','/manifest.json','/logo.svg','/icon.svg','/icon-192.png','/icon-512.png','/CrimsonText-Regular.woff','/CrimsonText-Italic.woff','/CrimsonText-SemiBold.woff','/CrimsonText-SemiBoldItalic.woff','/Montserrat.woff'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||u.pathname.startsWith('/api/')||u.pathname.startsWith('/nvi/')||u.pathname.startsWith('/ara/'))return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('/index.html'))))});
