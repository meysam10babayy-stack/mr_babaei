/* Service Worker - آکادمی نودَرس (نسخه ۱۰۵ پایدار و فوق‌سریع) */
const CACHE_NAME = 'nodars-academy-v105';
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

const OFFLINE_FALLBACK_HTML = `<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>آکادمی نودَرس — آفلاین</title></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f8fafc;font-family:Tahoma,sans-serif;color:#1e293b;padding:24px;"><div style="max-width:340px;width:100%;background:#fff;border:2px solid #e2e8f0;border-radius:24px;padding:28px 24px;text-align:center;box-shadow:0 12px 28px rgba(15,23,42,.08);"><div style="font-size:44px;margin-bottom:8px;">📡</div><h2 style="margin:0 0 8px;color:#4338ca;font-size:20px;">آکادمی نودَرس</h2><p style="margin:0 0 18px;font-size:13px;line-height:1.8;color:#475569;">اتصال اینترنت برقرار نیست و نسخه آفلاین صفحه هنوز ذخیره نشده است.</p><button onclick="location.reload()" style="background:linear-gradient(90deg,#4f46e5,#06b6d4);color:#fff;border:0;padding:12px 24px;border-radius:14px;font-weight:900;font-size:14px;cursor:pointer;font-family:inherit;">🔄 تلاش مجدد</button></div></body></html>`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all([
        ...APP_SHELL.map((u) => fetch(u, { cache: 'reload' }).then((r) => (r && r.ok) ? cache.put(u, r) : null).catch(() => {})),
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

  // صفحه اصلی HTML: تایم‌اوت هوشمند ۱.۴ ثانیه + آپدیت پس‌زمینه + صفحه آفلاین ایمن (بدون گیرکردن روی صفحه سفید)
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    const netFetch = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' });
    const bgUpdate = netFetch.then((res) => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((c) => {
          c.put(req.url, copy.clone()).catch(() => {});
          if (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')) {
            c.put('./index.html', copy).catch(() => {});
          }
        }).catch(() => {});
      }
      return res;
    }).catch(() => null);
    event.waitUntil(bgUpdate);

    event.respondWith(
      new Promise((resolve) => {
        let done = false;
        let netFailed = false;
        const offlineResp = () => new Response(OFFLINE_FALLBACK_HTML, {
          status: 503,
          headers: { 'Content-Type': 'text/html; charset=utf-8' }
        });
        const finishFromCache = (allowOfflineFallback) => {
          caches.match(req.url)
            .then((m) => m || caches.match('./index.html'))
            .then((cached) => {
              if (done) return;
              if (cached) { done = true; resolve(cached); }
              else if (allowOfflineFallback) { done = true; resolve(offlineResp()); }
            })
            .catch(() => {
              if (!done && allowOfflineFallback) { done = true; resolve(offlineResp()); }
            });
        };
        const tid = setTimeout(() => finishFromCache(netFailed), 1400);
        netFetch.then((res) => {
          clearTimeout(tid);
          if (done) return;
          if (res && res.status === 200) { done = true; resolve(res); }
          else { netFailed = true; finishFromCache(true); }
        }).catch(() => {
          clearTimeout(tid);
          netFailed = true;
          if (!done) finishFromCache(true);
        });
      })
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
        .catch(() => cached || new Response('', { status: 503, statusText: 'Offline' }));
    })
  );
});
// v105-min8-questions-instant-preempt-hedged-login-sync
