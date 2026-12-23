/* Service worker : cache d'abord, pour un usage hors ligne. Change VERSION a chaque mise a jour de l'appli. */
const VERSION='planificateur-repas-v2';
const FICHIERS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const copie=res.clone();caches.open(VERSION).then(c=>c.put(e.request,copie));return res;}).catch(()=>caches.match('./index.html'))));});
