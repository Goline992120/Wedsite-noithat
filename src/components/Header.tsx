import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND_INFO } from '../data/siteConfig';
import { PWAInstallButton } from './PWAInstallButton';

const NAV_LINKS = [
  { href: '#trang-chu', label: 'Trang chủ' },
  { href: '#dich-vu', label: 'Dịch vụ' },
  { href: '#du-an', label: 'Dự án' },
  { href: '#bao-gia', label: 'Bảng giá' },
  { href: '#hoi-dap', label: 'Hỏi đáp' },
  { href: '#lien-he', label: 'Liên hệ' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full safe-top transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E4DACB]'
          : 'bg-[#FAF7F2] border-b border-[#E4DACB]/80'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        {/* Zone 1: Single text brand wordmark */}
        <a
          href="#trang-chu"
          className="text-base sm:text-lg font-bold tracking-[0.06em] text-[#2A2622] hover:text-[#6B4423] transition-colors whitespace-nowrap shrink-0"
        >
          {BRAND_INFO.shortLogo}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#5C544B]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#6B4423] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#B08D57] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BRAND_INFO.telHref}
            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-[#6B4423] px-4 py-2 text-sm font-semibold text-[#FAF7F2] hover:bg-[#4F3118] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="h-4 w-4" strokeWidth={2} />
            Gọi {BRAND_INFO.phoneRaw}
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E4DACB] text-[#2A2622] hover:bg-[#F2EBE0] transition-colors md:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E4DACB] bg-[#FAF7F2] px-4 pb-5 pt-3 md:hidden"
        >
          <nav className="flex flex-col divide-y divide-[#E4DACB]/70" aria-label="Menu di động">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="py-3 text-base font-medium text-[#2A2622] hover:text-[#6B4423] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href={BRAND_INFO.telHref}
              onClick={() => setIsOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#6B4423] px-5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#4F3118] transition-colors tabular-nums"
            >
              <Phone className="h-4 w-4" />
              Gọi trực tiếp {BRAND_INFO.phoneDisplay}
            </a>
            <a
              href={BRAND_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-md border border-[#6B4423]/40 bg-white px-5 text-sm font-semibold text-[#6B4423] hover:bg-[#F2EBE0] transition-colors"
            >
              Chat Zalo tư vấn
            </a>
            <PWAInstallButton variant="menu" />
          </div>
        </div>
      )}
    </header>
  );
}
