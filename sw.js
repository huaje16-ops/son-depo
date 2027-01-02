// Oyunu telefona saklar: internetsiz de açılır. V değişince yeni sürüm iner.
const V='son-depo-975c04118e',F=["./", "act3.js", "app.js", "app.webmanifest", "data.js", "drive.js", "engine.js", "extra.js", "fonts.css", "hud.css", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png", "icons.js", "isle.js", "menu.js", "meta.js", "models1.js", "models2.js", "models3.js", "more.js", "morem1.js", "morem2.js", "music.js", "room.js", "sounds.js", "style.css", "three.lib.js", "ui.js", "under.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('son-depo-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(m=>m||fetch(r)))});
