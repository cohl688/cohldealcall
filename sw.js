const CACHE_NAME = 'cohl-hr-v10';
const APP_ASSETS = [
    './',
    './index.html',
    './V1_Sales.html',
    './VD_Sales.html',
    './VV_Sales.html',
    './OVCP_Sales.html',
    './TVCP_Sales.html',
    './VVCP_Sales.html',
    './runway_report.html',
    './hr_management.html',
    './hr_vv.html',
    './hr_tv.html',
    './hr_word.html',
    './manifest.json',
    './style.css',
    './common.js',
    './hr_common.js',
    './cohl-logo.png',
    './維港1號.jpg',
    './維港雙鑽.jpg',
    './維港·灣畔.jpg'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(APP_ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(
                keys.filter((key) => key.startsWith('cohl-hr-') && key !== CACHE_NAME)
                    .map((key) => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;

    const requestUrl = new URL(event.request.url);
    if (requestUrl.origin !== self.location.origin) return;

    event.respondWith(
        fetch(event.request)
            .then((response) => {
                if (response.ok) {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
                }
                return response;
            })
            .catch(async () => {
                const cached = await caches.match(event.request);
                if (cached) return cached;
                if (event.request.mode === 'navigate') {
                    return caches.match('./index.html');
                }
                return Response.error();
            })
    );
});
