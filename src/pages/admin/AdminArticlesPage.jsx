import { useState } from 'react';
import { Plus, Pencil, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import {
  useArticlesAdmin,
  useCreateArticle,
  useUpdateArticle,
  useDeleteArticle,
} from '@/features/articles/useArticles';
import { uploadHeroImage } from '@/features/hero/useHeroSlides';
import { DataTable } from '@/components/admin/data-table/DataTable';
import { AdminModal } from '@/components/admin/dialogs/AdminModal';
import { Button } from '@/components/common/Button';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SEO } from '@/components/seo/SEO';
import { getArticleFallbackImage } from '@/config/images.config';
import { formatDate, resolveImageUrl } from '@/utils/format';

const EMPTY_FORM = {
  title: '',
  slug: '',
  category: 'Tax Planning',
  date: '',
  readTime: '5 min read',
  author: 'CA Shambhu Kumar & Team',
  excerpt: '',
  featuredImage: '',
  content: '',
  isActive: true,
};

export function AdminArticlesPage() {
  const query = useArticlesAdmin();
  const createMutation = useCreateArticle();
  const updateMutation = useUpdateArticle();
  const deleteMutation = useDeleteArticle();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (article) => {
    setEditingId(article._id);
    setForm({
      title: article.title || '',
      slug: article.slug || '',
      category: article.category || 'Tax Planning',
      date: article.date || '',
      readTime: article.readTime || '5 min read',
      author: article.author || 'CA Shambhu Kumar & Team',
      excerpt: article.excerpt || '',
      featuredImage: article.featuredImage || '',
      content: article.content || '',
      isActive: article.isActive !== false,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadHeroImage(file);
      if (!url) throw new Error('No image URL returned.');
      setForm((prev) => ({ ...prev, featuredImage: url }));
      toast.success('Article image uploaded.');
    } catch (err) {
      toast.error(err?.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.category.trim() || !form.excerpt.trim() || !form.content.trim()) {
      toast.error('Title, Category, Excerpt, and Content are required.');
      return;
    }

    const payload = { ...form };
    if (!payload.slug?.trim()) delete payload.slug;
    if (!payload.date?.trim()) delete payload.date;
    if (!payload.featuredImage?.trim()) delete payload.featuredImage;

    try {
      if (editingId) {
        await updateMutation.mutateAsync({ id: editingId, data: payload });
        toast.success('Article updated successfully.');
      } else {
        await createMutation.mutateAsync(payload);
        toast.success('Article published successfully.');
      }
      closeModal();
    } catch (err) {
      toast.error(err?.message || 'Unable to save article.');
    }
  };

  const handleDelete = async (article) => {
    if (!window.confirm(`Delete article "${article.title}"?`)) return;
    try {
      await deleteMutation.mutateAsync(article._id);
      toast.success('Article deleted.');
    } catch (err) {
      toast.error(err?.message || 'Unable to delete article.');
    }
  };

  const columns = [
    {
      key: 'featuredImage',
      label: 'Image',
      render: (a) => (
        <img
          src={resolveImageUrl(a.featuredImage) || getArticleFallbackImage(a.category)}
          alt={a.title}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = getArticleFallbackImage(a.category);
          }}
          className="h-12 w-20 rounded-lg border border-[#CDD9F0] bg-slate-100 object-cover"
        />
      ),
    },
    {
      key: 'title',
      label: 'Title',
      sortable: true,
      render: (a) => (
        <div className="max-w-sm">
          <p className="truncate font-semibold text-[#0E2A5E]">{a.title}</p>
          <p className="truncate text-xs text-[#667085]">/{a.slug}</p>
        </div>
      ),
    },
    { key: 'category', label: 'Category', sortable: true },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      render: (a) => <span className="whitespace-nowrap">{a.date || formatDate(a.createdAt)}</span>,
    },
    {
      key: 'isActive',
      label: 'Status',
      sortable: true,
      render: (a) => <StatusBadge status={a.isActive ? 'active' : 'inactive'} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      render: (a) => (
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => openEdit(a)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD9F0] text-[#0E2A5E] hover:bg-[#F0F5FC] cursor-pointer"
            aria-label={`Edit ${a.title}`}
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleDelete(a)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-[#DC2626] hover:bg-red-50 cursor-pointer"
            aria-label={`Delete ${a.title}`}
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
      <SEO title="Manage Articles" path="/admin/articles" noIndex />
      <div>
        <h1 className="heading-h2 text-[#0E2A5E]">Articles &amp; Insights</h1>
        <p className="mt-1 text-sm text-[#667085]">
          Create, update, and manage published knowledge center articles.
        </p>
      </div>

      <DataTable
        data={query.data || []}
        columns={columns}
        searchKeys={['title', 'category', 'slug']}
        searchPlaceholder="Search articles..."
        ariaLabel="Articles management table"
        isLoading={query.isLoading}
        isError={query.isError}
        errorMessage={query.error?.message}
        onRetry={() => query.refetch()}
        emptyTitle="No articles found"
        emptyMessage="Click New Article to publish your first post."
        headerActions={
          <Button variant="primary" size="sm" onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            New Article
          </Button>
        }
      />

      <AdminModal
        open={modalOpen}
        onClose={closeModal}
        title={editingId ? 'Edit Article' : 'Create New Article'}
        subtitle="Publish guides to the Insights & Blog section."
        maxWidth="max-w-3xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#0E2A5E]">Title *</label>
            <input
              type="text"
              placeholder="Article headline"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Category *</label>
              <input
                type="text"
                placeholder="e.g. GST, Tax Planning, Startups"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Slug (optional)</label>
              <input
                type="text"
                placeholder="auto-generated if empty"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Date Label</label>
              <input
                type="text"
                placeholder="e.g. June 20, 2026"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Read Time</label>
              <input
                type="text"
                value={form.readTime}
                onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2A5E]">Author</label>
              <input
                type="text"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <label className="block text-xs font-semibold text-[#0E2A5E]">
                  Featured Image URL (or upload)
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={form.featuredImage}
                  onChange={(e) => setForm({ ...form, featuredImage: e.target.value })}
                  className={inputClass}
                />
              </div>
              <label className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-[#0E2A5E] bg-[#F0F5FC] px-4 text-sm font-semibold text-[#0E2A5E] hover:bg-[#0E2A5E] hover:text-white transition-colors cursor-pointer">
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="sr-only"
                />
              </label>
            </div>
            {form.featuredImage ? (
              <img
                src={resolveImageUrl(form.featuredImage)}
                alt="Article preview"
                className="h-36 w-full max-w-sm rounded-xl border border-[#CDD9F0] object-cover"
              />
            ) : null}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0E2A5E]">Excerpt *</label>
            <textarea
              rows={2}
              placeholder="Short summary shown on article cards"
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#CDD9F0] bg-white p-3 text-base sm:text-sm text-[#0E2A5E] focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0E2A5E]">
              Content (Markdown or HTML) *
            </label>
            <textarea
              rows={8}
              placeholder="Write article body..."
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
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
            Published (visible on public website)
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
              {editingId ? 'Save Changes' : 'Publish Article'}
            </Button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
