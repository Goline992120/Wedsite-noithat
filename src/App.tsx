import { useState } from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { ContactSection, FacebookIcon } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingActions } from './components/FloatingActions';
import { Header } from './components/Header';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PortfolioSection } from './components/PortfolioSection';
import { PWAInstallButton } from './components/PWAInstallButton';
import { QuoteCalculator } from './components/QuoteCalculator';
import { ResilientImage } from './components/ResilientImage';
import {
  BRAND_INFO,
  HERO_IMAGE,
  PROCESS_STEPS,
  SERVICES,
  TRUST_HIGHLIGHTS,
  type ProjectItem,
} from './data/siteConfig';

export default function App() {
  const [selectedCalcItemId, setSelectedCalcItemId] = useState('nano');

  const scrollToCalculator = (itemId: string) => {
    setSelectedCalcItemId(itemId);
    const section = document.getElementById('bao-gia');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleProjectQuote = (project: ProjectItem) => {
    const mapCategoryToItem: Record<ProjectItem['category'], string> = {
      wall: 'nano',
      ceiling: 'ceiling',
      floor: 'spc',
    };
    scrollToCalculator(mapCategoryToItem[project.category]);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A2622] flex flex-col">
      <Header />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section
          id="trang-chu"
          className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex items-end lg:items-center overflow-hidden bg-[#221D18]"
        >
          <div className="absolute inset-0">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Phòng khách hiện đại ốp tường nhựa lam sóng và PVC vân đá bởi Nội Thất Hùng Sữa"
              fallbackTitle="Nội Thất Hùng Sữa - Phòng khách hiện đại"
              loading="eager"
              className="h-full w-full object-cover object-center"
            />
            {/* Measured gradient scrim ensuring >= 4.5:1 WCAG text contrast */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#1B1612]/90 via-[#1B1612]/65 to-[#1B1612]/25"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#1B1612]/80 via-transparent to-transparent lg:hidden"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#D5BA8A] tracking-wide mb-3">
                {BRAND_INFO.brandName} · {BRAND_INFO.serviceArea}
              </p>
              <h1 className="text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.15] tracking-tight text-[#FAF7F2]">
                Kiến Tạo Không Gian Sống Đẳng Cấp Với Nội Thất Nhựa Hiện Đại
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#EFE7DC]">
                Chuyên ốp tường Nano, lam sóng, PVC giả đá, trần nhựa giả gỗ và sàn nhựa hèm khóa SPC. Chống ẩm mốc, mối mọt hiệu quả — thi công nhanh gọn, sạch đẹp và bền màu.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#du-an"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#B08D57] px-6 text-sm sm:text-base font-semibold text-[#1F1A15] hover:bg-[#C6A26A] transition-colors whitespace-nowrap"
                >
                  Xem dự án thực tế
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={BRAND_INFO.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#FAF7F2]/45 bg-[#1B1612]/35 px-6 text-sm sm:text-base font-semibold text-[#FAF7F2] hover:bg-[#FAF7F2]/15 backdrop-blur-xs transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#D5BA8A]" />
                  Chat Zalo tư vấn
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Trust Bar / Commitments */}
        <section
          aria-label="Cam kết dịch vụ"
          className="bg-white border-b border-[#E4DACB]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 divide-y divide-[#E4DACB] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {TRUST_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="py-7 sm:py-8 sm:px-6 first:sm:pl-0 last:lg:pr-0"
                >
                  <p className="text-2xl font-bold text-[#6B4423] tabular-nums">
                    {item.metric}
                  </p>
                  <h2 className="mt-1.5 text-base font-semibold text-[#2A2622]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#5C544B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Core Services */}
        <section id="dich-vu" className="py-16 sm:py-24 bg-[#FAF7F2]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#6B4423] mb-2">
                  Dịch vụ cốt lõi
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#2A2622]">
                  Giải pháp tường, trần và sàn trọn gói
                </h2>
                <p className="mt-3 text-base text-[#5C544B] leading-relaxed">
                  Vật tư chính hãng, hoàn thiện sắc nét từng đường nẹp phào, phù hợp nhà phố, phòng ngủ, cửa hàng và homestay tại Rạch Giá.
                </p>
              </div>
              <a
                href="#bao-gia"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B4423] hover:text-[#4F3118] transition-colors whitespace-nowrap shrink-0 underline decoration-[#B08D57] underline-offset-4"
              >
                Ước tính chi phí ngay
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-lg bg-white border border-[#E4DACB] transition-colors duration-200 hover:border-[#B08D57]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE0D2]">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3 text-xs font-medium text-[#6B4423] tabular-nums">
                      <span>{service.index}.</span>
                      <span className="text-[#5C544B]">{service.priceRef}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-[#2A2622] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#5C544B] leading-relaxed">
                      {service.summary}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm text-[#6B4423]">
                      {service.specs}
                    </p>

                    <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#E4DACB]/70">
                      <button
                        type="button"
                        onClick={() => scrollToCalculator(service.calculatorItemId)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B4423] hover:text-[#4F3118] transition-colors cursor-pointer"
                      >
                        Chọn dự toán dịch vụ này
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Filterable Portfolio + Lightbox */}
        <PortfolioSection onSelectProjectQuote={handleProjectQuote} />

        {/* 5. Interactive Quote Calculator */}
        <QuoteCalculator
          selectedItemId={selectedCalcItemId}
          onSelectItemId={setSelectedCalcItemId}
        />

        {/* 6. 4-Step Process Section */}
        <section id="quy-trinh" className="py-16 sm:py-24 bg-white border-t border-[#E4DACB]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#6B4423] mb-2">
                Quy trình làm việc
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#2A2622]">
                4 bước rõ ràng từ tư vấn đến bàn giao
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col border-t-2 border-[#B08D57]/70 pt-5"
                >
                  <span className="text-sm font-bold text-[#6B4423] tabular-nums">
                    Bước {item.step}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#2A2622] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5C544B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Interactive FAQ Accordion */}
        <FaqSection />

        {/* 8. Contact Form & Details */}
        <ContactSection />
      </main>

      {/* 9. Quiet Footer */}
      <footer className="bg-[#221D18] text-[#EAE1D6] border-t border-[#3A3229] safe-bottom">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between border-b border-[#FAF7F2]/12 pb-8">
            <div className="flex items-center gap-4">
              <img
                src="/apple-touch-icon.png"
                alt="Logo Hùng Sữa Decor - Nội Thất Rạch Giá"
                className="h-14 w-14 rounded-xl border border-[#D5BA8A]/35 shrink-0"
              />
              <div>
                <p className="text-lg font-bold tracking-[0.06em] text-[#FAF7F2]">
                  {BRAND_INFO.shortLogo}
                </p>
                <p className="mt-1 text-sm text-[#C6BCB0]">
                  {BRAND_INFO.brandName} · Thi công nội thất nhựa trọn gói tại Rạch Giá
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BRAND_INFO.telHref}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[#FAF7F2]/20 px-4 text-sm font-medium text-[#FAF7F2] hover:bg-[#FAF7F2]/10 transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#D5BA8A]" />
                {BRAND_INFO.phoneDisplay}
              </a>
              <a
                href={BRAND_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[#FAF7F2]/20 px-4 text-sm font-medium text-[#FAF7F2] hover:bg-[#FAF7F2]/10 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#D5BA8A]" />
                Zalo
              </a>
              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[#FAF7F2]/20 px-4 text-sm font-medium text-[#FAF7F2] hover:bg-[#FAF7F2]/10 transition-colors whitespace-nowrap"
              >
                <FacebookIcon className="h-4 w-4 text-[#D5BA8A]" />
                Facebook
              </a>
              <PWAInstallButton variant="footer" />
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#B4A99B]">
            <p>
              © {BRAND_INFO.copyrightYear} {BRAND_INFO.brandName} - Hùng Sữa Decor Rạch Giá.
            </p>
            <nav aria-label="Liên kết chân trang" className="flex flex-wrap items-center gap-5">
              <a href="#dich-vu" className="hover:text-[#FAF7F2] transition-colors">
                Dịch vụ
              </a>
              <a href="#du-an" className="hover:text-[#FAF7F2] transition-colors">
                Dự án
              </a>
              <a href="#bao-gia" className="hover:text-[#FAF7F2] transition-colors">
                Bảng giá
              </a>
              <a href="#hoi-dap" className="hover:text-[#FAF7F2] transition-colors">
                Hỏi đáp
              </a>
              <a href="#lien-he" className="hover:text-[#FAF7F2] transition-colors">
                Liên hệ
              </a>
            </nav>
          </div>
        </div>
      </footer>

      <OfflineIndicator />
      <FloatingActions />
    </div>
  );
}
