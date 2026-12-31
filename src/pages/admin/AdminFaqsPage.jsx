import { useState } from 'react';
import { Trash2, Plus, Pencil } from 'lucide-react';
import { toast } from 'sonner';
import {
  useFaqsAdmin,
  useCreateFaq,
  useUpdateFaq,
  useDeleteFaq,
} from '@/features/faqs/useFaqs';
import { DataTable } from '@/components/admin/data-table/DataTable';
import { AdminModal } from '@/components/admin/dialogs/AdminModal';
import { Button } from '@/components/common/Button';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SEO } from '@/components/seo/SEO';

const EMPTY_FORM = {
  question: '',
  answer: '',
  category: 'GST & Indirect Tax',
  order: 0,
  isActive: true,
};

export function AdminFaqsPage() {
  const query = useFaqsAdmin();
  const createMutation = useCreateFaq();
  const updateMutation = useUpdateFaq();
  const deleteMutation = useDeleteFaq();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (faq) => {
    setEditingId(faq._id);
    setForm({
      question: faq.question || '',
      answer: faq.answer || '',
      category: faq.category || 'GST & Indirect Tax',
      order: Number(faq.order ?? 0),
      isActive: faq.isActive !== false,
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
    if (!form.question.trim() || !form.answer.trim()) {
      toast.error('Question and answer are required.');
      return;
    }
    const payload = { ...form, order: Number(form.order) || 0 };
    try {
      if (editingId) {
        await updateMutation.mutateAsync({ id: editingId, data: payload });
        toast.success('FAQ updated.');
      } else {
        await createMutation.mutateAsync(payload);
        toast.success('FAQ added.');
      }
      closeModal();
    } catch (err) {
      toast.error(err?.message || 'Unable to save FAQ.');
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete FAQ "${item.question}"?`)) return;
    try {
      await deleteMutation.mutateAsync(item._id);
      toast.success('FAQ deleted.');
    } catch (err) {
      toast.error(err?.message || 'Unable to delete FAQ.');
    }
  };

  const columns = [
    {
      key: 'category',
      label: 'Category',
      sortable: true,
      render: (f) => (
        <span className="inline-block whitespace-nowrap rounded-full bg-[#F0F5FC] px-2.5 py-0.5 text-xs font-semibold text-[#0E2A5E]">
          {f.category}
        </span>
      ),
    },
    {
      key: 'question',
      label: 'Question & Answer',
      sortable: true,
      render: (f) => (
        <div className="max-w-xl">
          <p className="font-semibold text-[#0E2A5E]">{f.question}</p>
          <p className="mt-1 line-clamp-2 text-xs text-[#667085]">{f.answer}</p>
        </div>
      ),
    },
    {
      key: 'isActive',
      label: 'Status',
      sortable: true,
      render: (f) => <StatusBadge status={f.isActive !== false ? 'active' : 'inactive'} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      render: (f) => (
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => openEdit(f)}
            aria-label={`Edit FAQ ${f.question}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD9F0] text-[#0E2A5E] hover:bg-[#F0F5FC] cursor-pointer"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleDelete(f)}
            aria-label={`Delete FAQ ${f.question}`}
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
      <SEO title="Manage FAQs" path="/admin/faqs" noIndex />
      <div>
        <h1 className="heading-h2 text-[#0E2A5E]">FAQs Management</h1>
        <p className="mt-1 text-sm text-[#667085]">
          Manage frequently asked questions shown on the public website.
        </p>
      </div>

      <DataTable
        data={query.data || []}
        columns={columns}
        searchKeys={['category', 'question', 'answer']}
        searchPlaceholder="Search FAQs..."
        ariaLabel="FAQs management table"
        isLoading={query.isLoading}
        isError={query.isError}
        errorMessage={query.error?.message}
        onRetry={() => query.refetch()}
        emptyTitle="No FAQs yet"
        emptyMessage="Click Add FAQ to create your first entry."
        headerActions={
          <Button variant="primary" size="sm" onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add FAQ
          </Button>
        }
      />

      <AdminModal
        open={modalOpen}
        onClose={closeModal}
        title={editingId ? 'Edit FAQ' : 'Add New FAQ'}
        subtitle="Displayed in the homepage FAQ accordion."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Category</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Order</label>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0E2A5E]">Question *</label>
            <input
              type="text"
              placeholder="Enter question"
              value={form.question}
              onChange={(e) => setForm({ ...form, question: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0E2A5E]">Answer *</label>
            <textarea
              rows={4}
              placeholder="Enter clear, concise answer"
              value={form.answer}
              onChange={(e) => setForm({ ...form, answer: e.target.value })}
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
              {editingId ? 'Save Changes' : 'Add FAQ'}
            </Button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
