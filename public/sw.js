const CACHE_NAME = 'hung-sua-decor-v1';

const PRECACHE_URLS = [
  '/',
  '/manifest.webmanifest',
  '/apple-touch-icon.png',
  '/favicon-32x32.png',
  '/favicon.ico',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
];

const OFFLINE_HTML = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Ngoại tuyến | Hùng Sữa Decor</title>
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #FAF7F2; color: #2A2622; display: flex; min-height: 100vh; min-height: 100dvh; align-items: center; justify-content: center; padding: 24px; text-align: center; }
    .card { max-width: 400px; background: #fff; border: 1px solid #E4DACB; border-radius: 12px; padding: 28px; }
    h1 { font-size: 20px; margin: 0 0 10px; }
    p { font-size: 15px; line-height: 1.5; color: #5C544B; margin: 0 0 20px; }
    a { display: inline-block; background: #6B4423; color: #FAF7F2; text-decoration: none; font-weight: 600; padding: 12px 20px; border-radius: 8px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Đang mất kết nối mạng</h1>
    <p>Không thể tải trang mới lúc này. Bạn vẫn có thể gọi trực tiếp Nội Thất Hùng Sữa qua hotline <strong>0839 190 963</strong>.</p>
    <a href="tel:0839190963">Gọi 0839 190 963</a>
  </div>
</body>
</html>`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            cache.add(new Request(url, { cache: 'reload' })).catch(() => undefined)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // Only handle same-origin requests to avoid CORS/opaque caching issues in Safari
  if (url.origin !== self.location.origin) return;

  // Never serve stale sw.js or manifest from cache
  if (url.pathname === '/sw.js' || url.pathname === '/manifest.webmanifest') {
    return;
  }

  // Network-first for HTML navigations so index.html is never stuck broken or outdated
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/', copy)).catch(() => undefined);
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match('/');
          if (cached) return cached;
          return new Response(OFFLINE_HTML, {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          });
        })
    );
    return;
  }

  // Cache-first for static assets, icons, and bundled images
  const isStaticAsset =
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/icons/') ||
    url.pathname.startsWith('/src/assets/images/') ||
    url.pathname === '/apple-touch-icon.png' ||
    url.pathname === '/favicon-32x32.png' ||
    url.pathname === '/favicon.ico';

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && response.ok && response.status === 200) {
              const copy = response.clone();
              caches
                .open(CACHE_NAME)
                .then((cache) => cache.put(request, copy))
                .catch(() => undefined);
            }
            return response;
          })
          .catch(() => Response.error());
      })
    );
  }
});
