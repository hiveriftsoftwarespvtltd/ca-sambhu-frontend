import { cn } from '@/utils/format';

export function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded-lg bg-slate-200/80', className)} aria-hidden="true" />;
}

export function PageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1500px] px-4 py-12 sm:px-6 lg:px-8" role="status" aria-label="Loading page">
      <Skeleton className="mb-4 h-6 w-40" />
      <Skeleton className="mb-6 h-12 w-3/4 max-w-xl" />
      <Skeleton className="mb-10 h-5 w-full max-w-2xl" />
      <div className="grid gap-6 md:grid-cols-3">
        <Skeleton className="h-52 rounded-2xl" />
        <Skeleton className="h-52 rounded-2xl" />
        <Skeleton className="h-52 rounded-2xl" />
      </div>
    </div>
  );
}

export function CardGridSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading items">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-[#CDD9F0] bg-white p-6">
          <Skeleton className="mb-4 h-11 w-11 rounded-xl" />
          <Skeleton className="mb-3 h-6 w-3/4" />
          <Skeleton className="mb-2 h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      ))}
    </div>
  );
}
