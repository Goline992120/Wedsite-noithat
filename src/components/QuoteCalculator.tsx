import { useEffect, useMemo, useRef, useState } from 'react';
import { Calculator, Check, Copy, MessageCircle } from 'lucide-react';
import { BRAND_INFO, PRICING_ITEMS } from '../data/siteConfig';

interface QuoteCalculatorProps {
  selectedItemId: string;
  onSelectItemId: (id: string) => void;
}

const currencyFormatter = new Intl.NumberFormat('vi-VN');

function formatVnd(amount: number): string {
  return `${currencyFormatter.format(Math.round(amount / 1000) * 1000)} đ`;
}

export function QuoteCalculator({
  selectedItemId,
  onSelectItemId,
}: QuoteCalculatorProps) {
  const [inputMode, setInputMode] = useState<'dimensions' | 'area'>('dimensions');
  const [length, setLength] = useState('4.5');
  const [width, setWidth] = useState('3.2');
  const [directArea, setDirectArea] = useState('14.4');
  const [copiedNotice, setCopiedNotice] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const activeItem =
    PRICING_ITEMS.find((item) => item.id === selectedItemId) || PRICING_ITEMS[0];

  const totalArea = useMemo(() => {
    if (inputMode === 'area') {
      const val = parseFloat(directArea.replace(',', '.'));
      return Number.isFinite(val) && val > 0 ? Math.min(val, 2000) : 0;
    }
    const l = parseFloat(length.replace(',', '.'));
    const w = parseFloat(width.replace(',', '.'));
    if (!Number.isFinite(l) || !Number.isFinite(w) || l <= 0 || w <= 0) return 0;
    return Math.min(l * w, 2000);
  }, [inputMode, directArea, length, width]);

  const minTotal = totalArea * activeItem.minPrice;
  const maxTotal = totalArea * activeItem.maxPrice;

  const summaryText = useMemo(() => {
    const areaText = totalArea > 0 ? `${totalArea.toFixed(1)} m²` : 'Chưa nhập diện tích';
    const rangeText =
      totalArea > 0
        ? `${formatVnd(minTotal)} – ${formatVnd(maxTotal)}`
        : 'Cần đo đạc thực tế';
    const dimensionText =
      inputMode === 'dimensions' && totalArea > 0
        ? ` (kích thước ${length}m x ${width}m)`
        : '';
    return `Xin chào Nội Thất Hùng Sữa, tôi muốn nhận tư vấn báo giá:\n- Hạng mục: ${activeItem.name}\n- Diện tích ước tính: ${areaText}${dimensionText}\n- Khoảng giá tham khảo: ${rangeText}`;
  }, [activeItem.name, inputMode, length, width, maxTotal, minTotal, totalArea]);

  const copySummary = async () => {
    try {
      let copied = false;
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        try {
          await navigator.clipboard.writeText(summaryText);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied && typeof document !== 'undefined' && document.body) {
        const tempArea = document.createElement('textarea');
        tempArea.value = summaryText;
        tempArea.setAttribute('readonly', '');
        tempArea.style.position = 'fixed';
        tempArea.style.opacity = '0';
        tempArea.style.pointerEvents = 'none';
        document.body.appendChild(tempArea);
        tempArea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(tempArea);
      }

      setCopiedNotice(copied);
      if (copied) {
        if (copyTimerRef.current !== null) {
          window.clearTimeout(copyTimerRef.current);
        }
        copyTimerRef.current = window.setTimeout(() => setCopiedNotice(false), 3500);
      }
    } catch {
      setCopiedNotice(false);
    }
  };

  return (
    <section id="bao-gia" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#6B4423] mb-2">
            Bảng giá tham khảo
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#2A2622]">
            Dự toán chi phí nhanh
          </h2>
          <p className="mt-3 text-base text-[#5C544B] leading-relaxed">
            Chọn loại vật liệu và nhập kích thước để ước tính ngay ngân sách dự kiến trước khi khảo sát thực tế.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-white border border-[#E4DACB] rounded-lg p-5 sm:p-7">
            <fieldset>
              <legend className="text-sm font-semibold text-[#2A2622]">
                1. Chọn hạng mục thi công
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PRICING_ITEMS.map((item) => {
                  const isSelected = item.id === activeItem.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectItemId(item.id)}
                      aria-pressed={isSelected}
                      className={`flex flex-col items-start rounded-md border px-4 py-3 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#6B4423] bg-[#F7F1E7] text-[#2A2622]'
                          : 'border-[#E4DACB] bg-white text-[#5C544B] hover:border-[#B08D57]/70 hover:bg-[#FAF7F2]'
                      }`}
                    >
                      <span className="text-sm font-semibold text-[#2A2622]">
                        {item.shortName}
                      </span>
                      <span className="mt-1 text-xs text-[#6B4423] font-medium tabular-nums">
                        {currencyFormatter.format(item.minPrice)} –{' '}
                        {currencyFormatter.format(item.maxPrice)} đ/{item.unit}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-sm text-[#5C544B]">{activeItem.note}</p>
            </fieldset>

            <div className="mt-7 border-t border-[#E4DACB] pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#2A2622]">
                  2. Nhập kích thước cần làm
                </span>
                <div
                  className="inline-flex items-center rounded-md bg-[#F2EBE0] p-1"
                  role="group"
                  aria-label="Cách nhập diện tích"
                >
                  <button
                    type="button"
                    onClick={() => setInputMode('dimensions')}
                    className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      inputMode === 'dimensions'
                        ? 'bg-white text-[#2A2622] shadow-xs'
                        : 'text-[#5C544B] hover:text-[#2A2622]'
                    }`}
                  >
                    Dài × Rộng (m)
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputMode('area')}
                    className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      inputMode === 'area'
                        ? 'bg-white text-[#2A2622] shadow-xs'
                        : 'text-[#5C544B] hover:text-[#2A2622]'
                    }`}
                  >
                    Nhập sẵn m²
                  </button>
                </div>
              </div>

              {inputMode === 'dimensions' ? (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="calc-length"
                      className="block text-sm font-medium text-[#3D3731] mb-1.5"
                    >
                      Chiều dài / chiều ngang (m)
                    </label>
                    <input
                      id="calc-length"
                      type="number"
                      min="0"
                      max="200"
                      step="0.1"
                      inputMode="decimal"
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                      placeholder="Ví dụ: 4.5"
                      className="w-full h-11 rounded-md border border-[#D8CBB8] bg-[#FAF7F2] px-3.5 text-base text-[#2A2622] tabular-nums focus:border-[#6B4423] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="calc-width"
                      className="block text-sm font-medium text-[#3D3731] mb-1.5"
                    >
                      Chiều rộng / chiều cao (m)
                    </label>
                    <input
                      id="calc-width"
                      type="number"
                      min="0"
                      max="200"
                      step="0.1"
                      inputMode="decimal"
                      value={width}
                      onChange={(e) => setWidth(e.target.value)}
                      placeholder="Ví dụ: 3.2"
                      className="w-full h-11 rounded-md border border-[#D8CBB8] bg-[#FAF7F2] px-3.5 text-base text-[#2A2622] tabular-nums focus:border-[#6B4423] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="mt-4">
                  <label
                    htmlFor="calc-area"
                    className="block text-sm font-medium text-[#3D3731] mb-1.5"
                  >
                    Tổng diện tích (m²)
                  </label>
                  <input
                    id="calc-area"
                    type="number"
                    min="0"
                    max="2000"
                    step="0.5"
                    inputMode="decimal"
                    value={directArea}
                    onChange={(e) => setDirectArea(e.target.value)}
                    placeholder="Ví dụ: 18"
                    className="w-full sm:max-w-xs h-11 rounded-md border border-[#D8CBB8] bg-[#FAF7F2] px-3.5 text-base text-[#2A2622] tabular-nums focus:border-[#6B4423] focus:bg-white focus:outline-none"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Live Summary Panel */}
          <div className="lg:col-span-5 rounded-lg bg-[#2A2622] text-[#FAF7F2] p-6 sm:p-7">
            <div className="flex items-center gap-2 text-sm text-[#D5BA8A] font-medium">
              <Calculator className="h-4 w-4" strokeWidth={1.75} />
              <span>Kết quả ước tính</span>
            </div>

            <div className="mt-5 space-y-4 border-b border-[#FAF7F2]/15 pb-5">
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-[#D4CBC0]">Hạng mục</span>
                <span className="font-semibold text-right text-[#FAF7F2]">
                  {activeItem.shortName}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-[#D4CBC0]">Tổng diện tích</span>
                <span className="font-semibold text-lg text-[#FAF7F2] tabular-nums">
                  {totalArea > 0 ? `${totalArea.toFixed(1)} m²` : '0 m²'}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-[#D4CBC0]">Đơn giá tham khảo</span>
                <span className="font-medium text-[#E9DFD0] tabular-nums text-right">
                  {currencyFormatter.format(activeItem.minPrice)} –{' '}
                  {currencyFormatter.format(activeItem.maxPrice)} đ/m²
                </span>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm text-[#D4CBC0]">Khoảng giá dự kiến</p>
              <p
                aria-live="polite"
                className="mt-1.5 text-2xl sm:text-[26px] font-bold tracking-tight text-[#D5BA8A] tabular-nums"
              >
                {totalArea > 0
                  ? `${formatVnd(minTotal)} – ${formatVnd(maxTotal)}`
                  : 'Nhập kích thước để tính'}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#C6BCB0]">
                Mức giá chỉ mang tính tham khảo cho vật tư & thi công cơ bản. Giá chính xác phụ thuộc độ dày tấm, mẫu mã và hiện trạng tường/nền thực tế.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={BRAND_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={copySummary}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#B08D57] px-5 text-sm font-semibold text-[#1F1A15] hover:bg-[#C6A26A] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                Gửi dự toán này qua Zalo
              </a>

              <button
                type="button"
                onClick={copySummary}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#FAF7F2]/20 px-4 text-xs font-medium text-[#EAE1D6] hover:bg-[#FAF7F2]/10 transition-colors cursor-pointer"
              >
                {copiedNotice ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D5BA8A]" />
                    Đã sao chép nội dung dự toán
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Sao chép nội dung dự toán
                  </>
                )}
              </button>
            </div>

            {copiedNotice && (
              <p
                role="status"
                className="mt-3 text-center text-xs text-[#D5BA8A]"
              >
                Đã copy sẵn thông tin — bạn chỉ cần dán (Paste) vào khung chat Zalo.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
