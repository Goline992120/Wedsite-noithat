/**
 * Đăng ký Service Worker an toàn cho production / HTTPS.
 * - Không đăng ký trong dev mode để tránh cache hỏng hoặc lỗi Safari DevTools.
 * - Bọc try/catch đầy đủ để Safari Private Browsing / iframe không phát sinh lỗi Console.
 */
export function registerServiceWorker(): void {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return;
  }

  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) {
    return;
  }

  const isLocalhost =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname === '[::1]';

  const isSecureContext = window.location.protocol === 'https:' || isLocalhost;
  if (!isSecureContext) {
    return;
  }

  const onLoad = () => {
    try {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .catch(() => {
          // Silently ignore registration restrictions (e.g. Private Browsing or embedded WebView)
        });
    } catch {
      // No console noise on restricted WebKit contexts
    }
  };

  if (document.readyState === 'complete') {
    onLoad();
  } else {
    window.addEventListener('load', onLoad, { once: true });
  }
}
