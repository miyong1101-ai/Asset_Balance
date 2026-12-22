const CACHE='asset-balance-shell-v3.4';
const SHELL=['./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(p=>new Request(p,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data==='ACTIVATE')self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('asset-balance-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;const base=new URL('./',self.location.href);if(r.mode==='navigate'&&[base.pathname,new URL('index.html',base).pathname].includes(new URL(r.url).pathname)){e.respondWith(caches.open(CACHE).then(c=>c.match(new URL('index.html',base).href)).then(v=>v||fetch(r)));return;}if(SHELL.some(p=>new URL(p,base).href===r.url))e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(v=>v||fetch(r)));});
