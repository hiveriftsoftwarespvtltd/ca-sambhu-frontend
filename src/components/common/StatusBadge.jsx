import { cn } from '@/utils/format';

const STYLES = {
  pending: 'bg-amber-50 text-amber-800 border-amber-200',
  contacted: 'bg-blue-50 text-blue-800 border-blue-200',
  resolved: 'bg-green-50 text-[#1B9A3F] border-green-200',
  completed: 'bg-green-50 text-[#1B9A3F] border-green-200',
  rejected: 'bg-red-50 text-[#DC2626] border-red-200',
  cancelled: 'bg-red-50 text-[#DC2626] border-red-200',
  active: 'bg-green-50 text-[#1B9A3F] border-green-200',
  inactive: 'bg-slate-100 text-slate-600 border-slate-200',
  critical: 'bg-red-50 text-[#DC2626] border-red-200',
  upcoming: 'bg-blue-50 text-blue-800 border-blue-200',
};

export function StatusBadge({ status = 'Pending', className }) {
  const key = String(status).trim().toLowerCase();
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize',
        STYLES[key] || 'bg-slate-100 text-slate-700 border-slate-200',
        className,
      )}
    >
      {status}
    </span>
  );
}
