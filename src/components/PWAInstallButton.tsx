import { useEffect, useState } from 'react';
import { Download, Share, SquarePlus, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'footer' | 'menu';
}

export function PWAInstallButton({ variant = 'footer' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuide]);

  if (isInstalled) return null;

  const baseClass =
    variant === 'menu'
      ? 'inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#6B4423]/40 bg-white px-5 text-sm font-semibold text-[#6B4423] hover:bg-[#F2EBE0] transition-colors cursor-pointer'
      : 'inline-flex h-10 items-center gap-2 rounded-md border border-[#D5BA8A]/45 bg-[#2E2720] px-4 text-sm font-medium text-[#FAF7F2] hover:bg-[#3B3229] transition-colors whitespace-nowrap cursor-pointer';

  if (isInstallable) {
    return (
      <button type="button" onClick={install} className={baseClass}>
        <Download className="h-4 w-4 text-[#B08D57]" />
        Ghim lên màn hình chính
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className={baseClass}
      >
        <SquarePlus className="h-4 w-4 text-[#B08D57]" />
        {isIOS ? 'Thêm vào Màn hình chính' : 'Cài đặt ứng dụng'}
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-xl bg-[#FAF7F2] border border-[#E4DACB] p-6 text-[#2A2622] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/apple-touch-icon.png"
                  alt="Logo Hùng Sữa Decor"
                  className="h-12 w-12 rounded-xl border border-[#E4DACB] shrink-0"
                />
                <div>
                  <h3 id="pwa-guide-title" className="text-base font-bold text-[#2A2622]">
                    Hùng Sữa Decor
                  </h3>
                  <p className="text-xs text-[#5C544B]">
                    Ghim mở nhanh như ứng dụng
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Đóng hướng dẫn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E4DACB] text-[#2A2622] hover:bg-[#F2EBE0] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-5 space-y-3 text-sm text-[#3D3731] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#6B4423] tabular-nums shrink-0">1.</span>
                  <span>
                    Nhấn nút <strong className="inline-flex items-center gap-1 font-semibold"><Share className="h-3.5 w-3.5 inline text-[#6B4423]" /> Chia sẻ</strong> ở thanh công cụ dưới cùng của Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#6B4423] tabular-nums shrink-0">2.</span>
                  <span>
                    Cuộn xuống và chọn <strong className="font-semibold">Thêm vào MH chính (Add to Home Screen)</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#6B4423] tabular-nums shrink-0">3.</span>
                  <span>
                    Nhấn <strong className="font-semibold">Thêm</strong> ở góc trên phải để hiện logo Hùng Sữa Decor trên màn hình chính.
                  </span>
                </li>
              </ol>
            ) : (
              <p className="mt-5 text-sm text-[#3D3731] leading-relaxed">
                Mở menu trình duyệt (dấu ba chấm hoặc Chia sẻ) và chọn{' '}
                <strong className="font-semibold">Cài đặt ứng dụng / Thêm vào màn hình chính</strong> để mở nhanh Hùng Sữa Decor bất cứ lúc nào.
              </p>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 h-11 w-full rounded-md bg-[#6B4423] text-sm font-semibold text-[#FAF7F2] hover:bg-[#4F3118] transition-colors cursor-pointer"
            >
              Đã hiểu
            </button>
          </div>
        </div>
      )}
    </>
  );
}
