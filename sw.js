/* Service Worker - آکادمی نودَرس (نسخه ۱۲۲ پایدار و فوق‌سریع) */
const CACHE_NAME = 'nodars-academy-v122';
const APP_SHELL = [
  './',
  './index.html',
  './data.js?v=90',
  './manifest.json?v=122',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png',
  './icon.svg'
];
const CDN_LIBS = [
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
];

const OFFLINE_FALLBACK_HTML = `<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>آکادمی نودَرس — آفلاین</title></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f8fafc;font-family:Tahoma,sans-serif;color:#1e293b;padding:24px;"><div style="max-width:340px;width:100%;background:#fff;border:2px solid #e2e8f0;border-radius:24px;padding:28px 24px;text-align:center;box-shadow:0 12px 28px rgba(15,23,42,.08);"><div style="width:68px;height:68px;margin:0 auto 10px;"><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' style='width:100%;height:100%;display:block;' fill='none'><defs><linearGradient id='nd-left' x1='27' y1='80' x2='44' y2='36' gradientUnits='userSpaceOnUse'><stop offset='0%' stop-color='#4338CA'/><stop offset='50%' stop-color='#2563EB'/><stop offset='100%' stop-color='#22D3EE'/></linearGradient><linearGradient id='nd-mid' x1='52' y1='58' x2='82' y2='82' gradientUnits='userSpaceOnUse'><stop offset='0%' stop-color='#F43F5E'/><stop offset='48%' stop-color='#FB923C'/><stop offset='85%' stop-color='#FACC15'/><stop offset='100%' stop-color='#F97316'/></linearGradient><linearGradient id='nd-right' x1='72' y1='86' x2='82' y2='64' gradientUnits='userSpaceOnUse'><stop offset='0%' stop-color='#FACC15'/><stop offset='55%' stop-color='#FB923C'/><stop offset='100%' stop-color='#F43F5E'/></linearGradient><linearGradient id='nd-page-blue' x1='-21' y1='12' x2='-1' y2='-15' gradientUnits='userSpaceOnUse'><stop offset='0%' stop-color='#2563EB'/><stop offset='55%' stop-color='#0EA5E9'/><stop offset='100%' stop-color='#22D3EE'/></linearGradient><linearGradient id='nd-page-warm' x1='1' y1='12' x2='21' y2='-15' gradientUnits='userSpaceOnUse'><stop offset='0%' stop-color='#F43F5E'/><stop offset='52%' stop-color='#FB923C'/><stop offset='100%' stop-color='#FDE047'/></linearGradient><linearGradient id='nd-streak-blue' x1='19' y1='91' x2='57' y2='53' gradientUnits='userSpaceOnUse'><stop offset='0%' stop-color='#4338CA'/><stop offset='100%' stop-color='#22D3EE'/></linearGradient><linearGradient id='nd-streak-warm' x1='33' y1='85' x2='61' y2='57' gradientUnits='userSpaceOnUse'><stop offset='0%' stop-color='#F97316'/><stop offset='100%' stop-color='#FDE047'/></linearGradient><linearGradient id='nd-star-blue' x1='0' y1='-7' x2='0' y2='7' gradientUnits='userSpaceOnUse'><stop offset='0%' stop-color='#38BDF8'/><stop offset='100%' stop-color='#2563EB'/></linearGradient><linearGradient id='nd-star-warm' x1='0' y1='-5' x2='0' y2='5' gradientUnits='userSpaceOnUse'><stop offset='0%' stop-color='#FDE047'/><stop offset='100%' stop-color='#F97316'/></linearGradient><mask id='nd-slash-mask'><rect width='120' height='120' fill='white'/><line x1='18' y1='95' x2='62' y2='51' stroke='black' stroke-width='11.5' stroke-linecap='round'/></mask></defs><rect width='120' height='120' rx='28' fill='#FFFFFF'/><g mask='url(#nd-slash-mask)'><path d='M 27 78 L 27 49 C 27 36, 40 34, 46 45 L 54 60' stroke='url(#nd-left)' stroke-width='13.5' stroke-linecap='round' stroke-linejoin='round'/><path d='M 53.5 59.5 L 64 79 C 70 89, 82 86, 82 74 L 82 65' stroke='url(#nd-mid)' stroke-width='13.5' stroke-linecap='round' stroke-linejoin='round'/><path d='M 74 84 C 79 82, 82 78, 82 71 L 82 65' stroke='url(#nd-right)' stroke-width='13.5' stroke-linecap='round'/></g><g><line x1='19' y1='91' x2='57' y2='53' stroke='url(#nd-streak-blue)' stroke-width='3.2' stroke-linecap='round'/><line x1='33' y1='85' x2='61' y2='57' stroke='url(#nd-streak-warm)' stroke-width='3' stroke-linecap='round'/><line x1='15' y1='84' x2='32' y2='67' stroke='#3B82F6' stroke-width='1.8' stroke-linecap='round' opacity='0.9'/><line x1='37' y1='94' x2='47' y2='84' stroke='#F97316' stroke-width='1.8' stroke-linecap='round' opacity='0.9'/><circle cx='31' cy='91.5' r='1.7' fill='#FB923C'/></g><g transform='translate(76, 40) rotate(42)'><path d='M -2 15.5 C -9 12, -17 12, -23.5 15 L -23.5 -12.5 C -17 -15.5, -9 -15.5, -2 -12' stroke='#2563EB' stroke-width='2.8' stroke-linecap='round' stroke-linejoin='round' fill='none'/><path d='M 2 15.5 C 9 12, 17 12, 23.5 15 L 23.5 -12.5 C 17 -15.5, 9 -15.5, 2 -12' stroke='#F97316' stroke-width='2.8' stroke-linecap='round' stroke-linejoin='round' fill='none'/><path d='M -1 13.5 C -8 10, -15.5 10, -21.5 13 L -21.5 -11.5 C -15.5 -14.5, -8 -14.5, -1 -11 Z' fill='#FFFFFF'/><path d='M 1 13.5 C 8 10, 15.5 10, 21.5 13 L 21.5 -11.5 C 15.5 -14.5, 8 -14.5, 1 -11 Z' fill='#FFF7ED'/><path d='M -1 11.5 C -7 8, -14.5 8, -20.5 11 L -20.5 -13.5 C -14.5 -16.5, -7 -16.5, -1 -13 Z' fill='url(#nd-page-blue)'/><path d='M 1 11.5 C 7 8, 14.5 8, 20.5 11 L 20.5 -13.5 C 14.5 -16.5, 7 -16.5, 1 -13 Z' fill='url(#nd-page-warm)'/><line x1='0' y1='-13' x2='0' y2='12.5' stroke='#1E293B' stroke-opacity='0.18' stroke-width='1.4' stroke-linecap='round'/></g><g><path d='M 0 -7 Q 0 0 7 0 Q 0 0 0 7 Q 0 0 -7 0 Q 0 0 0 -7 Z' transform='translate(86, 15)' fill='url(#nd-star-blue)'/><path d='M 0 -4.2 Q 0 0 4.2 0 Q 0 0 0 4.2 Q 0 0 -4.2 0 Q 0 0 0 -4.2 Z' transform='translate(53, 22)' fill='#2563EB'/><path d='M 0 -3 Q 0 0 3 0 Q 0 0 0 3 Q 0 0 -3 0 Q 0 0 0 -3 Z' transform='translate(97, 26)' fill='#FB923C'/><path d='M 0 -4.8 Q 0 0 4.8 0 Q 0 0 0 4.8 Q 0 0 -4.8 0 Q 0 0 0 -4.8 Z' transform='translate(94, 65)' fill='url(#nd-star-warm)'/></g></svg></div><h2 style="margin:0 0 8px;color:#4338ca;font-size:20px;">آکادمی نودَرس</h2><p style="margin:0 0 18px;font-size:13px;line-height:1.8;color:#475569;">اتصال اینترنت برقرار نیست و نسخه آفلاین صفحه هنوز ذخیره نشده است.</p><button onclick="location.reload()" style="background:linear-gradient(90deg,#4f46e5,#06b6d4);color:#fff;border:0;padding:12px 24px;border-radius:14px;font-weight:900;font-size:14px;cursor:pointer;font-family:inherit;">🔄 تلاش مجدد</button></div></body></html>`;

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
    url.hostname.includes('liara.run') ||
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
          // هرگز پاسخ‌های opaque دامنه‌های خارجی را در کش قفل نکن تا خطاهای 404/403 موقت دائمی نشوند
          if (res && res.status === 200 && res.type !== 'opaque') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached || new Response('', { status: 503, statusText: 'Offline' }));
    })
  );
});
// v122-bugfixes-profile-sw-animations-and-perf-opt
