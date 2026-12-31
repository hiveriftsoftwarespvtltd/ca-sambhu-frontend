import { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/utils/format';

/**
 * Accessible, responsive modal dialog rendered over admin tables.
 * - Sticky header with title & close button
 * - Independently scrollable body inside 90dvh viewport cap
 * - Escape key & backdrop click close
 */
export function AdminModal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-2xl',
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#071A3E]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className={cn(
          'relative z-10 flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-2xl border border-[#CDD9F0] bg-white shadow-2xl',
          maxWidth,
        )}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#CDD9F0] bg-[#F8FBFF] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2 className="font-['DM_Sans'] text-lg font-bold text-[#0E2A5E]">{title}</h2>
            {subtitle ? <p className="mt-0.5 text-xs text-[#667085]">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#CDD9F0] bg-white text-[#3D5080] hover:bg-[#F0F5FC] hover:text-[#0E2A5E] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
