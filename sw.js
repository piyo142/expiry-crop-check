const CACHE='expiry-crop-independent-v1';
const ASSETS=['./','./index.html','./app.js','./master-search.js','./master.csv','./manifest.webmanifest','./vendor/tesseract.min.js','./vendor/worker.min.js','./vendor/tesseract-core.wasm.js','./vendor/tesseract-core-simd.wasm.js','./vendor/tesseract-core-lstm.wasm.js','./vendor/tesseract-core-simd-lstm.wasm.js','./vendor/lang/eng.traineddata.gz','./vendor/lang/jpn.traineddata.gz'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('expiry-crop-independent-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
