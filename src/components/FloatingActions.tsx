import { MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/siteConfig';
import { FacebookIcon } from './ContactSection';

export function FloatingActions() {
  return (
    <div
      aria-label="Liên hệ nhanh"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col items-end gap-2.5"
    >
      <a
        href={BRAND_INFO.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Mở Facebook Nội Thất Hùng Sữa"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#6B4423] border border-[#E4DACB] shadow-md hover:bg-[#F2EBE0] transition-transform duration-150 hover:scale-105"
      >
        <FacebookIcon className="h-5 w-5" />
      </a>

      <a
        href={BRAND_INFO.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Zalo tư vấn 0839190963"
        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#2A2622] px-4 text-sm font-semibold text-[#FAF7F2] shadow-md hover:bg-[#4F3118] transition-transform duration-150 hover:scale-[1.03] whitespace-nowrap"
      >
        <MessageCircle className="h-4 w-4 text-[#D5BA8A]" />
        <span className="hidden sm:inline">Chat Zalo</span>
      </a>

      <a
        href={BRAND_INFO.telHref}
        aria-label="Gọi ngay 0839190963"
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#6B4423] px-4 sm:px-5 text-sm font-semibold text-[#FAF7F2] shadow-lg hover:bg-[#4F3118] transition-transform duration-150 hover:scale-[1.03] whitespace-nowrap tabular-nums"
      >
        <Phone className="h-4 w-4" />
        <span className="hidden sm:inline">Gọi {BRAND_INFO.phoneRaw}</span>
      </a>
    </div>
  );
}
