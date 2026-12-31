import { useState, useMemo } from 'react';
import { Trash2, Plus, Pencil } from 'lucide-react';
import { toast } from 'sonner';
import {
  useComplianceAdmin,
  useCreateCompliance,
  useUpdateCompliance,
  useDeleteCompliance,
} from '@/features/compliance/useCompliance';
import { DataTable } from '@/components/admin/data-table/DataTable';
import { AdminModal } from '@/components/admin/dialogs/AdminModal';
import { Button } from '@/components/common/Button';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SEO } from '@/components/seo/SEO';

const STATUS_OPTIONS = ['Upcoming', 'Critical', 'Completed'];
const CATEGORY_OPTIONS = ['GST', 'Income Tax', 'TDS', 'Company Law', 'Audit', 'Other'];

const EMPTY_FORM = {
  title: '',
  date: '',
  category: 'GST',
  description: '',
  status: 'Upcoming',
  isActive: true,
};

export function AdminCompliancePage() {
  const query = useComplianceAdmin();
  const createMutation = useCreateCompliance();
  const updateMutation = useUpdateCompliance();
  const deleteMutation = useDeleteCompliance();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredData = useMemo(() => {
    const list = query.data || [];
    if (statusFilter === 'All') return list;
    return list.filter(
      (item) => String(item.status || 'Upcoming').toLowerCase() === statusFilter.toLowerCase(),
    );
  }, [query.data, statusFilter]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || '',
      date: item.date || '',
      category: item.category || 'GST',
      description: item.description || '',
      status: item.status || 'Upcoming',
      isActive: item.isActive !== false,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateMutation.mutateAsync({ id, data: { status } });
      toast.success(`Status updated to ${status}.`);
    } catch (err) {
      toast.error(err?.message || 'Unable to update status.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.date.trim() || !form.description.trim()) {
      toast.error('Title, due date, and description are required.');
      return;
    }
    try {
      if (editingId) {
        await updateMutation.mutateAsync({ id: editingId, data: form });
        toast.success('Compliance event updated.');
      } else {
        await createMutation.mutateAsync(form);
        toast.success('Compliance event added.');
      }
      closeModal();
    } catch (err) {
      toast.error(err?.message || 'Unable to save compliance item.');
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    try {
      await deleteMutation.mutateAsync(item._id);
      toast.success('Compliance item deleted.');
    } catch (err) {
      toast.error(err?.message || 'Unable to delete item.');
    }
  };

  const columns = [
    {
      key: 'title',
      label: 'Title & Description',
      sortable: true,
      render: (item) => (
        <div className="max-w-md">
          <p className="font-semibold text-[#0E2A5E]">{item.title}</p>
          <p className="mt-1 line-clamp-2 text-xs text-[#667085]">{item.description}</p>
        </div>
      ),
    },
    { key: 'category', label: 'Category', sortable: true },
    {
      key: 'date',
      label: 'Due Date',
      sortable: true,
      render: (item) => <span className="whitespace-nowrap font-medium">{item.date}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (item) => (
        <div className="flex items-center gap-2">
          <StatusBadge status={item.status} />
          <select
            value={item.status || 'Upcoming'}
            aria-label={`Change status for ${item.title}`}
            onChange={(e) => handleStatusChange(item._id, e.target.value)}
            className="min-h-[32px] rounded-md border border-[#CDD9F0] bg-white px-2 text-xs font-medium text-[#0E2A5E]"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      ),
    },
    {
      key: 'isActive',
      label: 'Visibility',
      sortable: true,
      render: (item) => <StatusBadge status={item.isActive !== false ? 'active' : 'inactive'} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      render: (item) => (
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => openEdit(item)}
            aria-label={`Edit ${item.title}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD9F0] text-[#0E2A5E] hover:bg-[#F0F5FC] cursor-pointer"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleDelete(item)}
            aria-label={`Delete ${item.title}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-[#DC2626] hover:bg-red-50 cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  const inputClass =
    'mt-1 w-full min-h-[44px] rounded-lg border border-[#CDD9F0] bg-white px-3 text-base sm:text-sm text-[#0E2A5E] focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15';

  return (
    <div className="space-y-6">
      <SEO title="Compliance Calendar" path="/admin/compliance" noIndex />
      <div>
        <h1 className="heading-h2 text-[#0E2A5E]">Compliance Calendar</h1>
        <p className="mt-1 text-sm text-[#667085]">
          Create, edit, update status, filter, and delete statutory filing deadlines.
        </p>
      </div>

      <DataTable
        data={filteredData}
        columns={columns}
        searchKeys={['title', 'category', 'description', 'status', 'date']}
        searchPlaceholder="Search compliance items..."
        ariaLabel="Compliance calendar table"
        minTableWidth="min-w-[820px]"
        isLoading={query.isLoading}
        isError={query.isError}
        errorMessage={query.error?.message}
        onRetry={() => query.refetch()}
        emptyTitle="No compliance events"
        emptyMessage="No events match your current filter."
        headerActions={
          <Button variant="primary" size="sm" onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Event
          </Button>
        }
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

      <AdminModal
        open={modalOpen}
        onClose={closeModal}
        title={editingId ? 'Edit Compliance Event' : 'Add Compliance Due Date'}
        subtitle="Track statutory deadlines across GST, Income Tax, TDS, and Company Law."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Title *</label>
              <input
                type="text"
                placeholder="e.g. GST GSTR-3B Filing"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Due Date *</label>
              <input
                type="text"
                placeholder="e.g. July 20, 2026"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={inputClass}
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className={inputClass}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0E2A5E]">Description *</label>
            <textarea
              rows={3}
              placeholder="Short summary of the filing requirement"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#CDD9F0] bg-white p-3 text-base sm:text-sm text-[#0E2A5E] focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-[#0E2A5E] cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="h-4 w-4 accent-[#0E2A5E]"
            />
            Active (visible on public website)
          </label>

          <div className="flex flex-wrap justify-end gap-2.5 border-t border-[#CDD9F0] pt-4">
            <Button type="button" variant="secondary" size="sm" onClick={closeModal}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={createMutation.isPending || updateMutation.isPending}
            >
              {editingId ? 'Save Changes' : 'Add Compliance Event'}
            </Button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
