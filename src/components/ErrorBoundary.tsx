import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BRAND_INFO } from '../data/siteConfig';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error handled by fallback UI so users always see contact info.
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2] px-4 text-center text-[#2A2622]">
          <div className="max-w-md rounded-lg border border-[#E4DACB] bg-white p-8">
            <h1 className="text-xl font-bold text-[#2A2622]">
              Không thể hiển thị trang
            </h1>
            <p className="mt-3 text-sm text-[#5C544B] leading-relaxed">
              Đã có sự cố trình duyệt tạm thời. Bạn vui lòng tải lại trang hoặc liên hệ trực tiếp{' '}
              <span className="font-semibold text-[#6B4423] tabular-nums">
                {BRAND_INFO.phoneDisplay}
              </span>
              .
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex h-10 items-center justify-center rounded-md bg-[#6B4423] px-5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#4F3118] transition-colors cursor-pointer"
              >
                Tải lại trang
              </button>
              <a
                href={BRAND_INFO.telHref}
                className="inline-flex h-10 items-center justify-center rounded-md border border-[#D8CBB8] px-5 text-sm font-semibold text-[#2A2622] hover:bg-[#FAF7F2] transition-colors"
              >
                Gọi {BRAND_INFO.phoneRaw}
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
