import { useState } from 'react';
import { Plus, Pencil, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import {
  useHeroSlidesAdmin,
  useCreateHeroSlide,
  useUpdateHeroSlide,
  useDeleteHeroSlide,
  uploadHeroImage,
} from '@/features/hero/useHeroSlides';
import { DataTable } from '@/components/admin/data-table/DataTable';
import { AdminModal } from '@/components/admin/dialogs/AdminModal';
import { Button } from '@/components/common/Button';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SEO } from '@/components/seo/SEO';
import { resolveImageUrl } from '@/utils/format';

const EMPTY_FORM = {
  eyebrow: '',
  title: '',
  description: '',
  imageUrl: '',
  altText: '',
  primaryCtaLabel: 'Schedule Consultation',
  primaryCtaLink: '/consultation',
  secondaryCtaLabel: 'Explore Our Services',
  secondaryCtaLink: '/services',
  order: 0,
  isActive: true,
};

export function AdminHeroSlidesPage() {
  const query = useHeroSlidesAdmin();
  const createMutation = useCreateHeroSlide();
  const updateMutation = useUpdateHeroSlide();
  const deleteMutation = useDeleteHeroSlide();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (slide) => {
    setEditingId(slide._id);
    setForm({
      eyebrow: slide.eyebrow || '',
      title: slide.title || '',
      description: slide.description || '',
      imageUrl: slide.imageUrl || '',
      altText: slide.altText || '',
      primaryCtaLabel: slide.primaryCtaLabel || 'Schedule Consultation',
      primaryCtaLink: slide.primaryCtaLink || '/consultation',
      secondaryCtaLabel: slide.secondaryCtaLabel || 'Explore Our Services',
      secondaryCtaLink: slide.secondaryCtaLink || '/services',
      order: Number(slide.order ?? 0),
      isActive: slide.isActive !== false,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadHeroImage(file);
      if (!url) throw new Error('No image URL returned by server.');
      setForm((prev) => ({ ...prev, imageUrl: url }));
      toast.success('Hero image uploaded successfully.');
    } catch (err) {
      toast.error(err?.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.eyebrow.trim() || !form.title.trim() || !form.description.trim() || !form.imageUrl.trim()) {
      toast.error('Eyebrow, Title, Description, and Image URL are required.');
      return;
    }

    const payload = { ...form, order: Number(form.order) || 0 };
    try {
      if (editingId) {
        await updateMutation.mutateAsync({ id: editingId, data: payload });
        toast.success('Hero slide updated successfully.');
      } else {
        await createMutation.mutateAsync(payload);
        toast.success('Hero slide created successfully.');
      }
      closeModal();
    } catch (err) {
      toast.error(err?.message || 'Unable to save hero slide.');
    }
  };

  const handleDelete = async (slide) => {
    if (!window.confirm(`Delete hero slide "${slide.title}"?`)) return;
    try {
      await deleteMutation.mutateAsync(slide._id);
      toast.success('Hero slide deleted.');
    } catch (err) {
      toast.error(err?.message || 'Unable to delete hero slide.');
    }
  };

  const columns = [
    {
      key: 'imageUrl',
      label: 'Preview',
      render: (s) => (
        <img
          src={resolveImageUrl(s.imageUrl)}
          alt={s.altText || s.title}
          className="h-14 w-24 rounded-lg border border-[#CDD9F0] object-cover bg-slate-100"
        />
      ),
    },
    {
      key: 'title',
      label: 'Slide Content',
      sortable: true,
      render: (s) => (
        <div className="max-w-md">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#F4761C]">
            {s.eyebrow}
          </p>
          <p className="mt-0.5 font-semibold text-[#0E2A5E]">{s.title}</p>
          <p className="mt-0.5 line-clamp-2 text-xs text-[#667085]">{s.description}</p>
        </div>
      ),
    },
    {
      key: 'order',
      label: 'Order',
      sortable: true,
      render: (s) => <span className="font-bold text-[#0E2A5E] tabular-nums">{s.order ?? 0}</span>,
    },
    {
      key: 'isActive',
      label: 'Status',
      sortable: true,
      render: (s) => <StatusBadge status={s.isActive ? 'active' : 'inactive'} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      render: (s) => (
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => openEdit(s)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD9F0] text-[#0E2A5E] hover:bg-[#F0F5FC] cursor-pointer"
            aria-label={`Edit ${s.title}`}
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleDelete(s)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-[#DC2626] hover:bg-red-50 cursor-pointer"
            aria-label={`Delete ${s.title}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  const inputClass =
    'mt-1 w-full min-h-[44px] rounded-lg border border-[#CDD9F0] bg-white px-3.5 text-base sm:text-sm text-[#0E2A5E] focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15';

  return (
    <div className="space-y-6">
      <SEO title="Hero Slides" path="/admin/hero-slides" noIndex />
      <div>
        <h1 className="heading-h2 text-[#0E2A5E]">Hero Slides Management</h1>
        <p className="mt-1 text-sm text-[#667085]">
          Create, edit, upload images, reorder, and delete homepage hero slider items.
        </p>
      </div>

      <DataTable
        data={query.data || []}
        columns={columns}
        searchKeys={['eyebrow', 'title', 'description']}
        searchPlaceholder="Search hero slides..."
        ariaLabel="Hero slides table"
        isLoading={query.isLoading}
        isError={query.isError}
        errorMessage={query.error?.message}
        onRetry={() => query.refetch()}
        emptyTitle="No hero slides found"
        emptyMessage="Click Add Hero Slide to create your first banner."
        headerActions={
          <Button variant="primary" size="sm" onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Hero Slide
          </Button>
        }
      />

      <AdminModal
        open={modalOpen}
        onClose={closeModal}
        title={editingId ? 'Edit Hero Slide' : 'Add New Hero Slide'}
        subtitle="Changes appear live on the homepage hero slider."
        maxWidth="max-w-3xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Eyebrow Label *</label>
              <input
                type="text"
                placeholder="e.g. CHARTERED ACCOUNTANTS"
                value={form.eyebrow}
                onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Display Order</label>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0E2A5E]">Headline *</label>
            <input
              type="text"
              placeholder="Main hero headline"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0E2A5E]">Description *</label>
            <textarea
              rows={2}
              placeholder="Supporting paragraph text"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#CDD9F0] bg-white p-3 text-base sm:text-sm text-[#0E2A5E] focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">
                Background Image URL * (or upload)
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                className={inputClass}
              />
            </div>
            <label className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-[#0E2A5E] bg-[#F0F5FC] px-4 text-sm font-semibold text-[#0E2A5E] hover:bg-[#0E2A5E] hover:text-white transition-colors cursor-pointer">
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={uploading}
                className="sr-only"
              />
            </label>
          </div>

          {form.imageUrl ? (
            <div className="relative h-36 overflow-hidden rounded-xl border border-[#CDD9F0] bg-[#071A3E]">
              <img src={resolveImageUrl(form.imageUrl)} alt="Preview" className="h-full w-full object-cover opacity-75" />
              <div className="absolute inset-0 flex items-center bg-gradient-to-r from-[#071A3E]/85 via-[#0E2A5E]/50 to-transparent px-5">
                <div className="max-w-md text-white">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#F4761C]">
                    {form.eyebrow || 'EYEBROW PREVIEW'}
                  </p>
                  <p className="mt-1 line-clamp-2 text-base font-bold">
                    {form.title || 'Headline Preview'}
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Primary CTA Label</label>
              <input
                type="text"
                value={form.primaryCtaLabel}
                onChange={(e) => setForm({ ...form, primaryCtaLabel: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Primary CTA Link</label>
              <input
                type="text"
                value={form.primaryCtaLink}
                onChange={(e) => setForm({ ...form, primaryCtaLink: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Secondary CTA Label</label>
              <input
                type="text"
                value={form.secondaryCtaLabel}
                onChange={(e) => setForm({ ...form, secondaryCtaLabel: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Secondary CTA Link</label>
              <input
                type="text"
                value={form.secondaryCtaLink}
                onChange={(e) => setForm({ ...form, secondaryCtaLink: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-[#0E2A5E] cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="h-4 w-4 accent-[#0E2A5E]"
            />
            Active (visible on homepage slider)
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
              {editingId ? 'Save Changes' : 'Add Hero Slide'}
            </Button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
