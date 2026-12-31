import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/utils/format';

export function Breadcrumb({ items = [], light = false, className }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('mb-5', className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <ChevronRight
                  className={cn('h-3.5 w-3.5', light ? 'text-slate-300' : 'text-[#667085]')}
                  aria-hidden="true"
                />
              ) : null}
              {isLast || !item.to ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={cn('font-medium', light ? 'text-white' : 'text-[#0E2A5E]')}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={cn(
                    'transition-colors hover:underline underline-offset-4',
                    light ? 'text-slate-200 hover:text-white' : 'text-[#667085] hover:text-[#0E2A5E]',
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
