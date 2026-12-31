import { useState } from 'react';
import { Trash2, Plus, Pencil } from 'lucide-react';
import { toast } from 'sonner';
import {
  useDownloadsAdmin,
  useCreateDownload,
  useUpdateDownload,
  useDeleteDownload,
} from '@/features/downloads/useDownloads';
import { DataTable } from '@/components/admin/data-table/DataTable';
import { AdminModal } from '@/components/admin/dialogs/AdminModal';
import { Button } from '@/components/common/Button';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SEO } from '@/components/seo/SEO';

const EMPTY_FORM = {
  title: '',
  format: 'PDF',
  size: '1.0 MB',
  category: 'Checklists',
  link: '#',
  isActive: true,
};

export function AdminDownloadsPage() {
  const query = useDownloadsAdmin();
  const createMutation = useCreateDownload();
  const updateMutation = useUpdateDownload();
  const deleteMutation = useDeleteDownload();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || '',
      format: item.format || 'PDF',
      size: item.size || '1.0 MB',
      category: item.category || 'Checklists',
      link: item.link || '#',
      isActive: item.isActive !== false,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error('Title is required.');
      return;
    }
    try {
      if (editingId) {
        await updateMutation.mutateAsync({ id: editingId, data: form });
        toast.success('Resource updated.');
      } else {
        await createMutation.mutateAsync(form);
        toast.success('Resource added.');
      }
      closeModal();
    } catch (err) {
      toast.error(err?.message || 'Unable to save resource.');
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete resource "${item.title}"?`)) return;
    try {
      await deleteMutation.mutateAsync(item._id);
      toast.success('Resource deleted.');
    } catch (err) {
      toast.error(err?.message || 'Unable to delete resource.');
    }
  };

  const columns = [
    {
      key: 'title',
      label: 'Resource Title',
      sortable: true,
      render: (item) => <span className="font-semibold text-[#0E2A5E]">{item.title}</span>,
    },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'format', label: 'Format', sortable: true },
    { key: 'size', label: 'Size', sortable: true },
    {
      key: 'isActive',
      label: 'Status',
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
      <SEO title="Manage Downloads" path="/admin/downloads" noIndex />
      <div>
        <h1 className="heading-h2 text-[#0E2A5E]">Downloadable Resources</h1>
        <p className="mt-1 text-sm text-[#667085]">Manage checklists, worksheets, and guides.</p>
      </div>

      <DataTable
        data={query.data || []}
        columns={columns}
        searchKeys={['title', 'category', 'format']}
        searchPlaceholder="Search resources..."
        ariaLabel="Downloads management table"
        isLoading={query.isLoading}
        isError={query.isError}
        errorMessage={query.error?.message}
        onRetry={() => query.refetch()}
        emptyTitle="No resources yet"
        emptyMessage="Click Add Resource to publish checklists or guides."
        headerActions={
          <Button variant="primary" size="sm" onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Resource
          </Button>
        }
      />

      <AdminModal
        open={modalOpen}
        onClose={closeModal}
        title={editingId ? 'Edit Resource' : 'Add Downloadable Resource'}
        subtitle="Provide checklist, worksheet, or guide metadata and URL."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#0E2A5E]">Title *</label>
            <input
              type="text"
              placeholder="e.g. GST Reconciliation Worksheet"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Format</label>
              <input
                type="text"
                placeholder="PDF / XLSX"
                value={form.format}
                onChange={(e) => setForm({ ...form, format: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">File Size</label>
              <input
                type="text"
                placeholder="e.g. 1.2 MB"
                value={form.size}
                onChange={(e) => setForm({ ...form, size: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Category</label>
              <input
                type="text"
                placeholder="Checklists"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0E2A5E]">Download URL</label>
            <input
              type="text"
              placeholder="https://..."
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              className={inputClass}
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
              {editingId ? 'Save Changes' : 'Add Resource'}
            </Button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
