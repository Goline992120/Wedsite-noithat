import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO, SERVICES } from '../data/siteConfig';

interface FormErrors {
  fullName?: string;
  phone?: string;
  service?: string;
}

export function FacebookIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5Z" />
    </svg>
  );
}

export function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICES[0]?.title ?? '');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<{
    fullName: string;
    phone: string;
    service: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Vui lòng nhập họ và tên của bạn.';
    }
    const cleanPhone = phone.replace(/[\s.-]/g, '');
    if (!/^(0|\+84)[35789]\d{8}$/.test(cleanPhone)) {
      next.phone = 'Vui lòng nhập số điện thoại Việt Nam hợp lệ (ví dụ: 0839190963).';
    }
    if (!service.trim()) {
      next.service = 'Vui lòng chọn hạng mục cần tư vấn.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({
      fullName: fullName.trim(),
      phone: phone.trim(),
      service,
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFullName('');
    setPhone('');
    setNotes('');
    setErrors({});
  };

  return (
    <section id="lien-he" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#6B4423] mb-2">
            Tư vấn & khảo sát miễn phí
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#2A2622]">
            Liên hệ Nội Thất Hùng Sữa
          </h2>
          <p className="mt-3 text-base text-[#5C544B] leading-relaxed">
            Để lại thông tin bên dưới hoặc gọi trực tiếp để được hẹn lịch mang mẫu tận nơi tại Rạch Giá.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Consultation Form */}
          <div className="lg:col-span-7 bg-white border border-[#E4DACB] rounded-lg p-6 sm:p-8">
            {submittedData ? (
              <div className="py-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F2EBE0] text-[#6B4423]">
                  <CheckCircle2 className="h-6 w-6" strokeWidth={2} />
                </div>
                <h3 className="mt-4 text-xl sm:text-2xl font-bold text-[#2A2622]">
                  Đã tiếp nhận yêu cầu tư vấn
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#5C544B] leading-relaxed">
                  Cảm ơn <span className="font-semibold text-[#2A2622]">{submittedData.fullName}</span>.
                  Chúng tôi đã ghi nhận nhu cầu{' '}
                  <span className="font-semibold text-[#2A2622]">{submittedData.service}</span>{' '}
                  qua số <span className="font-semibold text-[#2A2622] tabular-nums">{submittedData.phone}</span>.
                  Để nhận mẫu ảnh và báo giá nhanh hơn, bạn có thể nhắn trực tiếp qua Zalo ngay bên dưới.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={BRAND_INFO.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#6B4423] px-5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#4F3118] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Mở Zalo {BRAND_INFO.phoneRaw}
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex h-11 items-center justify-center rounded-md border border-[#D8CBB8] bg-white px-5 text-sm font-semibold text-[#2A2622] hover:bg-[#FAF7F2] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Gửi yêu cầu khác
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#2A2622] mb-1.5"
                    >
                      Họ và tên <span className="text-[#9E3A26]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="Ví dụ: Anh Minh"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-name' : undefined}
                      className={`w-full h-11 rounded-md border px-3.5 text-sm sm:text-base bg-[#FAF7F2] text-[#2A2622] focus:bg-white focus:outline-none ${
                        errors.fullName
                          ? 'border-[#9E3A26] focus:border-[#9E3A26]'
                          : 'border-[#D8CBB8] focus:border-[#6B4423]'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="error-name" className="mt-1.5 text-xs text-[#9E3A26]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#2A2622] mb-1.5"
                    >
                      Số điện thoại / Zalo <span className="text-[#9E3A26]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="Ví dụ: 0912345678"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`w-full h-11 rounded-md border px-3.5 text-sm sm:text-base bg-[#FAF7F2] text-[#2A2622] tabular-nums focus:bg-white focus:outline-none ${
                        errors.phone
                          ? 'border-[#9E3A26] focus:border-[#9E3A26]'
                          : 'border-[#D8CBB8] focus:border-[#6B4423]'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs text-[#9E3A26]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-medium text-[#2A2622] mb-1.5"
                  >
                    Hạng mục cần làm <span className="text-[#9E3A26]">*</span>
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full h-11 rounded-md border border-[#D8CBB8] bg-[#FAF7F2] px-3.5 text-sm sm:text-base text-[#2A2622] focus:border-[#6B4423] focus:bg-white focus:outline-none"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    <option value="Cần tư vấn tổng thể nhiều hạng mục">
                      Cần tư vấn tổng thể nhiều hạng mục
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-sm font-medium text-[#2A2622] mb-1.5"
                  >
                    Ghi chú diện tích hoặc khu vực thi công
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ví dụ: Phòng khách khoảng 25 m² ở phường An Hòa, muốn xem mẫu vân gỗ sáng..."
                    className="w-full rounded-md border border-[#D8CBB8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm sm:text-base text-[#2A2622] focus:border-[#6B4423] focus:bg-white focus:outline-none resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-md bg-[#6B4423] px-7 text-sm font-semibold text-[#FAF7F2] hover:bg-[#4F3118] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Gửi yêu cầu tư vấn miễn phí
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Card */}
          <aside className="lg:col-span-5 rounded-lg bg-[#2A2622] text-[#FAF7F2] p-6 sm:p-8 flex flex-col justify-between gap-7">
            <div>
              <h3 className="text-xl font-bold text-[#FAF7F2]">
                {BRAND_INFO.brandName}
              </h3>
              <p className="mt-1.5 text-sm text-[#D5BA8A] font-medium">
                {BRAND_INFO.shortLogo}
              </p>

              <div className="mt-6 space-y-5 border-t border-[#FAF7F2]/15 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#D5BA8A] shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div>
                    <p className="text-[#C6BCB0]">Hotline / Zalo tư vấn</p>
                    <a
                      href={BRAND_INFO.telHref}
                      className="mt-0.5 block text-lg font-bold text-[#FAF7F2] hover:text-[#D5BA8A] transition-colors tabular-nums"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#D5BA8A] shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div>
                    <p className="text-[#C6BCB0]">Khu vực phục vụ</p>
                    <p className="mt-0.5 font-medium text-[#FAF7F2]">
                      {BRAND_INFO.serviceArea}
                    </p>
                    <p className="mt-0.5 text-xs text-[#C6BCB0]">{BRAND_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#D5BA8A] shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div>
                    <p className="text-[#C6BCB0]">Giờ mở cửa</p>
                    <p className="mt-0.5 font-medium text-[#FAF7F2] tabular-nums">
                      {BRAND_INFO.workingHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href={BRAND_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#B08D57] px-5 text-sm font-semibold text-[#1F1A15] hover:bg-[#C6A26A] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                Chat Zalo ngay
              </a>
              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#FAF7F2]/25 px-5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#FAF7F2]/10 transition-colors whitespace-nowrap"
              >
                <FacebookIcon className="h-4 w-4" />
                Xem Fanpage Facebook
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
