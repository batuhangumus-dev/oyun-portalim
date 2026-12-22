importScripts('https://jsdelivr.net');
importScripts('/uv.config.js');
importScripts('https://jsdelivr.net');

const sw = new UVServiceWorker();
self.addEventListener('fetch', (event) => event.respondWith(sw.fetch(event)));
