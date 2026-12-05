const C='gst-v1',A=['./','index.html','manifest.json','vendor/tesseract.min.js','vendor/worker.min.js','vendor/pdf.min.js','vendor/pdf.worker.min.js','vendor/jszip.min.js','vendor/eng.traineddata.gz','vendor/tesseract-core-lstm.wasm.js','vendor/tesseract-core-lstm.wasm','vendor/tesseract-core-simd-lstm.wasm.js','vendor/tesseract-core-simd-lstm.wasm'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
