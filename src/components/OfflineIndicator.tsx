import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-4 z-40 inline-flex items-center gap-2 rounded-md bg-[#2A2622] px-3.5 py-2 text-xs font-medium text-[#FAF7F2] shadow-lg border border-[#D5BA8A]/40"
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <WifiOff className="h-3.5 w-3.5 text-[#D5BA8A] shrink-0" />
      <span>Đang ngoại tuyến — hiển thị dữ liệu đã lưu</span>
    </div>
  );
}
