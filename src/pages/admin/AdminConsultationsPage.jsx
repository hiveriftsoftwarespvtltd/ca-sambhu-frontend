import { useState, useMemo } from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  useConsultationsAdmin,
  useUpdateConsultation,
  useDeleteConsultation,
} from '@/features/consultations/useConsultations';
import { DataTable } from '@/components/admin/data-table/DataTable';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SEO } from '@/components/seo/SEO';

const STATUS_OPTIONS = ['Pending', 'Contacted', 'Resolved', 'Rejected'];

export function AdminConsultationsPage() {
  const query = useConsultationsAdmin();
  const updateMutation = useUpdateConsultation();
  const deleteMutation = useDeleteConsultation();
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredData = useMemo(() => {
    const list = query.data || [];
    if (statusFilter === 'All') return list;
    return list.filter((c) => String(c.status || 'Pending').toLowerCase() === statusFilter.toLowerCase());
  }, [query.data, statusFilter]);

  const handleStatusChange = async (id, status) => {
    try {
      await updateMutation.mutateAsync({ id, data: { status } });
      toast.success(`Status updated to ${status}.`);
    } catch (err) {
      toast.error(err?.message || 'Unable to update status.');
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete consultation request from "${item.name}"?`)) return;
    try {
      await deleteMutation.mutateAsync(item._id);
      toast.success('Consultation deleted.');
    } catch (err) {
      toast.error(err?.message || 'Unable to delete consultation.');
    }
  };

  const columns = [
    {
      key: 'name',
      label: 'Client',
      sortable: true,
      render: (c) => (
        <div className="max-w-xs">
          <p className="font-semibold text-[#0E2A5E]">{c.name}</p>
          <p className="break-all text-xs text-[#667085]">{c.email}</p>
          <p className="text-xs text-[#667085]">{c.phone}</p>
          {c.message ? (
            <p className="mt-1 line-clamp-2 text-xs italic text-[#3D5080]">“{c.message}”</p>
          ) : null}
        </div>
      ),
    },
    { key: 'topic', label: 'Topic', sortable: true },
    {
      key: 'date',
      label: 'Preferred Slot',
      sortable: true,
      render: (c) => (
        <div className="whitespace-nowrap text-xs">
          <p className="font-semibold text-[#0E2A5E]">{c.date}</p>
          <p className="text-[#667085]">{c.time}</p>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (c) => <StatusBadge status={c.status || 'Pending'} />,
    },
    {
      key: 'update',
      label: 'Update',
      render: (c) => (
        <select
          value={c.status || 'Pending'}
          aria-label={`Update status for ${c.name}`}
          onChange={(e) => handleStatusChange(c._id, e.target.value)}
          className="min-h-[38px] rounded-lg border border-[#CDD9F0] bg-white px-2.5 text-xs font-semibold text-[#0E2A5E]"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      ),
    },
    {
      key: 'actions',
      label: 'Delete',
      align: 'right',
      render: (c) => (
        <button
          type="button"
          onClick={() => handleDelete(c)}
          aria-label={`Delete consultation from ${c.name}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-[#DC2626] hover:bg-red-50 cursor-pointer"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <SEO title="Consultations" path="/admin/consultations" noIndex />
      <div>
        <h1 className="heading-h2 text-[#0E2A5E]">Consultation Enquiries</h1>
        <p className="mt-1 text-sm text-[#667085]">
          Review, filter, and update client consultation requests.
        </p>
      </div>

      <DataTable
        data={filteredData}
        columns={columns}
        searchKeys={['name', 'email', 'phone', 'topic', 'message']}
        searchPlaceholder="Search enquiries..."
        ariaLabel="Consultations management table"
        minTableWidth="min-w-[780px]"
        isLoading={query.isLoading}
        isError={query.isError}
        errorMessage={query.error?.message}
        onRetry={() => query.refetch()}
        emptyTitle="No consultations found"
        emptyMessage="No enquiry records match the selected status filter."
        filterSlot={
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="min-h-[42px] rounded-lg border border-[#CDD9F0] bg-white px-3 text-sm font-medium text-[#0E2A5E]"
          >
            <option value="All">All Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        }
      />
    </div>
  );
}
