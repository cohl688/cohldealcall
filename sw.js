const CACHE_NAME = 'cohl-hr-v12';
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
    './維港·灣畔.jpg',
    'https://cdn.jsdelivr.net/npm/chart.js',
    'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
    'https://cdn.jsdelivr.net/npm/sortablejs@latest/Sortable.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js'
];

function personalizeRunwayNoSales(response) {
    return response.text().then((html) => {
        const original = 'summaryEl.value = "沒有偵測到跑道區成交。";';
        const replacement = "const noSalesDate = dateStr.replace(/\\(.*?\\)/g, '').trim(); summaryEl.value = `截至 19:00，今天 (${noSalesDate}) 啟德跑道區暫未有成交。`;";
        const updatedHtml = html.replace(original, replacement);
        const headers = new Headers(response.headers);
        headers.delete('content-length');
        headers.delete('content-encoding');
        return new Response(updatedHtml, {
            status: response.status,
            statusText: response.statusText,
            headers
        });
    });
}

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
    event.respondWith(
        fetch(event.request)
            .then(async (response) => {
                let responseToReturn = response;
                if (requestUrl.origin === self.location.origin && requestUrl.pathname.endsWith('/runway_report.html')) {
                    responseToReturn = await personalizeRunwayNoSales(response);
                }
                if (responseToReturn.ok) {
                    const copy = responseToReturn.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
                }
                return responseToReturn;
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
