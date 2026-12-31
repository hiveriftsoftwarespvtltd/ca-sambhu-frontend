import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react';
import { Button } from '@/components/common/Button';

export function ErrorState({
  title = 'Unable to load content',
  message = 'Something went wrong while fetching data from the server.',
  onRetry,
}) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50/70 px-6 py-12 text-center"
      role="alert"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-[#DC2626]">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-[#0E2A5E]">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-[#3D5080]">{message}</p>
      {onRetry ? (
        <Button variant="navy" size="sm" className="mt-5" onClick={onRetry}>
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Try Again
        </Button>
      ) : null}
    </div>
  );
}

export function EmptyState({
  title = 'No items found',
  message = 'There are no records matching your current selection.',
  actionLabel,
  onAction,
  actionTo,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D0D5DD] bg-white px-6 py-14 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F5FC] text-[#0E2A5E]">
        <Inbox className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-[#0E2A5E]">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-[#667085]">{message}</p>
      {actionLabel && (onAction || actionTo) ? (
        <Button
          variant="secondary"
          size="sm"
          className="mt-5"
          to={actionTo}
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
