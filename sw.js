const cdnBase = 'https://' + 'cdn.jsdelivr.net/npm/@titaniumnetwork-dev/ultraviolet@2.0.0/dist/';
importScripts(cdnBase + 'uv.bundle.js');
importScripts('/uv.config.js');
importScripts(cdnBase + 'uv.sw.js');

const sw = new UVServiceWorker();
self.addEventListener('fetch', (event) => event.respondWith(sw.fetch(event)));
