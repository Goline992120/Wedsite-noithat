import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BRAND_INFO, FAQ_ITEMS } from '../data/siteConfig';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="hoi-dap"
      className="py-16 sm:py-24 bg-[#F2EBE0]/65 border-y border-[#E4DACB]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-sm font-medium text-[#6B4423] mb-2">
              Giải đáp thắc mắc
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#2A2622]">
              Câu hỏi thường gặp
            </h2>
            <p className="mt-3 text-base text-[#5C544B] leading-relaxed">
              Tổng hợp thông tin về bảo hành, thời gian thi công, độ an toàn vật liệu và cách vệ sinh tấm ốp tường nhựa, sàn nhựa SPC.
            </p>
            <div className="mt-6 pt-6 border-t border-[#E4DACB]">
              <p className="text-sm text-[#5C544B]">Cần tư vấn trường hợp riêng?</p>
              <a
                href={BRAND_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center text-sm font-semibold text-[#6B4423] underline decoration-[#B08D57] underline-offset-4 hover:text-[#4F3118] transition-colors tabular-nums"
              >
                Nhắn Zalo {BRAND_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-8 bg-white border border-[#E4DACB] rounded-lg divide-y divide-[#E4DACB]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;
              return (
                <div key={item.id} className="px-5 sm:px-7">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-start justify-between gap-4 py-5 text-left cursor-pointer group"
                    >
                      <span className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-[#6B4423]">
                          {item.topic}
                        </span>
                        <span className="text-base sm:text-[17px] font-semibold text-[#2A2622] group-hover:text-[#6B4423] transition-colors leading-snug">
                          {item.question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-[#6B4423] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        strokeWidth={1.75}
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-5 pr-8 text-sm sm:text-base text-[#5C544B] leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
