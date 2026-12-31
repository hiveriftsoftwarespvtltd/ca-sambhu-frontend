import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@/utils/format';
import { Button } from '@/components/common/Button';
import { ErrorState, EmptyState } from '@/components/feedback/StateBlocks';

const PAGE_SIZES = [10, 20, 50];

/**
 * Reusable semantic, accessible, mobile-responsive enterprise DataTable.
 * - Wraps <table> in its own overflow-x-auto region so only the table scrolls horizontally.
 * - Supports client-side search, sorting (with aria-sort), pagination, and page-size control.
 */
export function DataTable({
  data = [],
  columns = [],
  rowKey = (row) => row._id || row.id,
  searchPlaceholder = 'Search records...',
  searchKeys = [],
  isLoading = false,
  isError = false,
  errorMessage,
  onRetry,
  emptyTitle = 'No records found',
  emptyMessage = 'Try adjusting your search or filter criteria.',
  emptyActionLabel,
  emptyActionTo,
  filterSlot = null,
  headerActions = null,
  ariaLabel = 'Data records table',
  minTableWidth = 'min-w-[680px]',
}) {
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, dir: 'asc' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return data;
    return data.filter((row) => {
      const keys = searchKeys.length > 0 ? searchKeys : Object.keys(row || {});
      return keys.some((k) => {
        const val = row?.[k];
        return val !== null && val !== undefined && String(val).toLowerCase().includes(q);
      });
    });
  }, [data, search, searchKeys]);

  const sorted = useMemo(() => {
    if (!sortConfig.key) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      const av = a?.[sortConfig.key] ?? '';
      const bv = b?.[sortConfig.key] ?? '';
      const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true });
      return sortConfig.dir === 'asc' ? cmp : -cmp;
    });
    return copy;
  }, [filtered, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page, pageSize]);

  const toggleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key !== key) return { key, dir: 'asc' };
      if (prev.dir === 'asc') return { key, dir: 'desc' };
      return { key: null, dir: 'asc' };
    });
    setPage(1);
  };

  const rangeStart = sorted.length === 0 ? 0 : (page - 1) * pageSize + 1;
  const rangeEnd = Math.min(page * pageSize, sorted.length);

  return (
    <div className="min-w-0 w-full rounded-xl border border-[#CDD9F0] bg-white shadow-xs">
      {/* Responsive Toolbar */}
      <div className="flex flex-col gap-3 border-b border-[#CDD9F0] p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center min-w-0">
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full min-h-[42px] rounded-lg border border-[#CDD9F0] bg-[#F8FBFF] pl-9 pr-3 text-base sm:text-sm text-[#0E2A5E] placeholder:text-[#667085] focus:border-[#0E2A5E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15"
            />
          </div>
          {filterSlot}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {onRetry ? (
            <Button variant="secondary" size="sm" onClick={onRetry} aria-label="Refresh table">
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Refresh</span>
            </Button>
          ) : null}
          {headerActions}
        </div>
      </div>

      {/* States */}
      {isLoading ? (
        <div className="space-y-3 p-6" role="status" aria-label="Loading records">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 w-full animate-pulse rounded-lg bg-slate-100" />
          ))}
        </div>
      ) : isError ? (
        <div className="p-6">
          <ErrorState message={errorMessage || 'Unable to load records.'} onRetry={onRetry} />
        </div>
      ) : sorted.length === 0 ? (
        <div className="p-6">
          <EmptyState
            title={emptyTitle}
            message={emptyMessage}
            actionLabel={emptyActionLabel}
            actionTo={emptyActionTo}
          />
        </div>
      ) : (
        <>
          {/* Dedicated Horizontal Scroll Container */}
          <div
            className="w-full overflow-x-auto overscroll-x-contain"
            role="region"
            aria-label={ariaLabel}
            tabIndex={0}
          >
            <table className={cn('w-full border-collapse text-left text-[13px] sm:text-sm', minTableWidth)}>
              <thead className="border-b border-[#CDD9F0] bg-[#F0F5FC] text-xs font-bold uppercase tracking-wider text-[#0E2A5E]">
                <tr>
                  {columns.map((col) => {
                    const isSorted = sortConfig.key === col.key;
                    const ariaSort = col.sortable
                      ? isSorted
                        ? sortConfig.dir === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : 'none'
                      : undefined;
                    return (
                      <th
                        key={col.key}
                        scope="col"
                        aria-sort={ariaSort}
                        className={cn(
                          'px-4 py-3.5 whitespace-nowrap',
                          col.align === 'right' && 'text-right',
                          col.headerClassName,
                        )}
                      >
                        {col.sortable ? (
                          <button
                            type="button"
                            onClick={() => toggleSort(col.key)}
                            className={cn(
                              'inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#0E2A5E] hover:text-[#F4761C] cursor-pointer',
                              col.align === 'right' && 'ml-auto',
                            )}
                          >
                            <span>{col.label}</span>
                            {isSorted ? (
                              sortConfig.dir === 'asc' ? (
                                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                              )
                            ) : (
                              <ArrowUpDown className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
                            )}
                          </button>
                        ) : (
                          col.label
                        )}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {paginated.map((row) => (
                  <tr key={rowKey(row)} className="align-top transition-colors hover:bg-[#F8FBFF]">
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={cn(
                          'px-4 py-3.5 text-[#3D5080]',
                          col.align === 'right' && 'text-right',
                          col.cellClassName,
                        )}
                      >
                        {col.render ? col.render(row) : row?.[col.key] ?? '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Responsive Pagination Footer */}
          <div className="flex flex-col gap-3 border-t border-[#CDD9F0] px-4 py-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:text-sm">
            <div className="flex flex-wrap items-center gap-3 text-[#5C6B8A]">
              <span className="tabular-nums">
                Showing <strong className="text-[#0E2A5E]">{rangeStart}–{rangeEnd}</strong> of{' '}
                <strong className="text-[#0E2A5E]">{sorted.length}</strong>
              </span>
              <label className="inline-flex items-center gap-1.5">
                <span>Rows:</span>
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setPage(1);
                  }}
                  aria-label="Rows per page"
                  className="min-h-[34px] rounded-md border border-[#CDD9F0] bg-white px-2 text-xs font-semibold text-[#0E2A5E]"
                >
                  {PAGE_SIZES.map((sz) => (
                    <option key={sz} value={sz}>{sz}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD9F0] text-[#0E2A5E] hover:bg-[#F0F5FC] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-semibold text-[#0E2A5E] tabular-nums">
                {page} / {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD9F0] text-[#0E2A5E] hover:bg-[#F0F5FC] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
