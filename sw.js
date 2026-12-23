/* Service Worker - کلاس ۴/۴ باشگاه قهرمانان (طراح: آقای بابایی - نسخه ۹۴ فوق‌سریع) */
const CACHE_NAME = 'hc44-club-v94';
const APP_SHELL = [
  './',
  './index.html',
  './data.js?v=90',
  './manifest.json'
];
const CDN_LIBS = [
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
];

function fetchWithTimeoutSW(req, ms) {
  return new Promise((resolve, reject) => {
    const tid = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(req).then((res) => { clearTimeout(tid); resolve(res); }, (err) => { clearTimeout(tid); reject(err); });
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all([
        ...APP_SHELL.map((u) => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})),
        ...CDN_LIBS.map((u) => fetch(u, { mode: 'no-cors' }).then((r) => cache.put(u, r)).catch(() => {}))
      ]))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      if (clients.length > 0 && 'focus' in clients[0]) return clients[0].focus();
      if (self.clients.openWindow) return self.clients.openWindow('./index.html');
    })
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // هرگز درخواست‌های زنده API (گوگل شیت، کلودفلر ورکر و ...) را کش نکن
  if (
    url.pathname.endsWith('/sw.js') ||
    url.hostname.includes('script.google.com') ||
    url.hostname.includes('googleusercontent.com') ||
    url.hostname.includes('drive.google.com') ||
    url.hostname.includes('workers.dev') ||
    url.searchParams.has('action')
  ) {
    return;
  }

  // فایل‌های حجیم نسخه‌بندی‌شده (data.js و grades-data.js) و کتابخانه‌های ثابت CDN -> کاملاً Cache-First
  // (حذف دانلود تکراری ۶ تا ۱۰ مگابایتی در هر بار باز کردن سایت روی نت موبایل!)
  const isImmutableAsset =
    url.pathname.endsWith('/data.js') ||
    url.pathname.endsWith('/grades-data.js') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.hostname.includes('cdnjs.cloudflare.com') ||
    url.hostname.includes('cdn.tailwindcss.com');

  if (isImmutableAsset) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  // صفحه اصلی HTML: حداکثر ۱.۴ ثانیه منتظر شبکه بمان؛ در غیر این صورت فوری از کش باز شو و در پس‌زمینه آپدیت کن
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetchWithTimeoutSW(new Request(req, { cache: 'no-cache' }), 1400)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((m) => m || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
    })
  );
});
// v94-ultra-scale-5x-capacity
