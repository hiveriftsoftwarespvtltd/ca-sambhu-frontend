import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { useArticleById, useCreateArticle, useUpdateArticle } from '@/features/articles/useArticles';
import { uploadHeroImage } from '@/features/hero/useHeroSlides';
import { Button } from '@/components/common/Button';
import { PageSkeleton } from '@/components/feedback/Skeleton';
import { SEO } from '@/components/seo/SEO';

const articleSchema = z.object({
  title: z.string().trim().min(3, 'Title is required.'),
  slug: z.string().trim().optional(),
  category: z.string().trim().min(2, 'Category is required.'),
  date: z.string().trim().optional(),
  readTime: z.string().trim().optional(),
  author: z.string().trim().optional(),
  excerpt: z.string().trim().min(10, 'Excerpt must be at least 10 characters.'),
  featuredImage: z.string().trim().optional(),
  content: z.string().trim().min(20, 'Content must be at least 20 characters.'),
  isActive: z.boolean().optional(),
});

export function AdminArticleFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const existingQuery = useArticleById(id);
  const createMutation = useCreateArticle();
  const updateMutation = useUpdateArticle();
  const [uploading, setUploading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(articleSchema),
    defaultValues: {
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
    },
  });

  useEffect(() => {
    if (isEdit && existingQuery.data) {
      const a = existingQuery.data;
      reset({
        title: a.title || '',
        slug: a.slug || '',
        category: a.category || 'Tax Planning',
        date: a.date || '',
        readTime: a.readTime || '5 min read',
        author: a.author || '',
        excerpt: a.excerpt || '',
        featuredImage: a.featuredImage || '',
        content: a.content || '',
        isActive: a.isActive !== false,
      });
    }
  }, [isEdit, existingQuery.data, reset]);

  const featuredImageValue = watch('featuredImage');

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadHeroImage(file);
      if (!url) throw new Error('No image URL returned.');
      setValue('featuredImage', url, { shouldDirty: true });
      toast.success('Article image uploaded.');
    } catch (err) {
      toast.error(err?.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  if (isEdit && existingQuery.isLoading) return <PageSkeleton />;

  const onSubmit = async (values) => {
    const payload = { ...values };
    if (!payload.slug) delete payload.slug;
    if (!payload.date) delete payload.date;
    if (!payload.featuredImage) delete payload.featuredImage;

    try {
      if (isEdit) {
        await updateMutation.mutateAsync({ id, data: payload });
        toast.success('Article updated successfully.');
      } else {
        await createMutation.mutateAsync(payload);
        toast.success('Article created successfully.');
      }
      navigate('/admin/articles');
    } catch (err) {
      toast.error(err?.message || 'Unable to save article.');
    }
  };

  const inputClass =
    'mt-1.5 w-full min-h-[44px] rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2 text-sm text-[#0E2A5E] focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15';

  return (
    <div className="max-w-3xl space-y-6">
      <SEO title={isEdit ? 'Edit Article' : 'Create Article'} path="/admin/articles" noIndex />
      <div>
        <Link
          to="/admin/articles"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#667085] hover:text-[#0E2A5E]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to articles
        </Link>
        <h1 className="mt-2 heading-h2 text-[#0E2A5E]">
          {isEdit ? 'Edit Article' : 'Create New Article'}
        </h1>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-5 rounded-2xl border border-[#CDD9F0] bg-white p-6 md:p-8"
      >
        <div>
          <label htmlFor="art-title" className="block text-sm font-medium text-[#0E2A5E]">
            Title *
          </label>
          <input id="art-title" type="text" className={inputClass} {...register('title')} />
          {errors.title ? <p className="mt-1 text-xs text-[#DC2626]">{errors.title.message}</p> : null}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="art-category" className="block text-sm font-medium text-[#0E2A5E]">
              Category *
            </label>
            <input id="art-category" type="text" className={inputClass} {...register('category')} />
            {errors.category ? <p className="mt-1 text-xs text-[#DC2626]">{errors.category.message}</p> : null}
          </div>
          <div>
            <label htmlFor="art-slug" className="block text-sm font-medium text-[#0E2A5E]">
              Slug (optional)
            </label>
            <input id="art-slug" type="text" placeholder="auto-generated if empty" className={inputClass} {...register('slug')} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="art-date" className="block text-sm font-medium text-[#0E2A5E]">Date Label</label>
            <input id="art-date" type="text" placeholder="e.g. June 20, 2026" className={inputClass} {...register('date')} />
          </div>
          <div>
            <label htmlFor="art-read" className="block text-sm font-medium text-[#0E2A5E]">Read Time</label>
            <input id="art-read" type="text" className={inputClass} {...register('readTime')} />
          </div>
          <div>
            <label htmlFor="art-author" className="block text-sm font-medium text-[#0E2A5E]">Author</label>
            <input id="art-author" type="text" className={inputClass} {...register('author')} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <label htmlFor="art-img" className="block text-sm font-medium text-[#0E2A5E]">
                Featured Image URL (or upload)
              </label>
              <input id="art-img" type="url" placeholder="https://..." className={inputClass} {...register('featuredImage')} />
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
          {featuredImageValue ? (
            <img
              src={featuredImageValue}
              alt="Article preview"
              className="h-40 w-full max-w-sm rounded-xl border border-[#CDD9F0] object-cover"
            />
          ) : null}
        </div>

        <div>
          <label htmlFor="art-excerpt" className="block text-sm font-medium text-[#0E2A5E]">
            Excerpt *
          </label>
          <textarea id="art-excerpt" rows={3} className={inputClass} {...register('excerpt')} />
          {errors.excerpt ? <p className="mt-1 text-xs text-[#DC2626]">{errors.excerpt.message}</p> : null}
        </div>

        <div>
          <label htmlFor="art-content" className="block text-sm font-medium text-[#0E2A5E]">
            Content (Markdown or HTML) *
          </label>
          <textarea id="art-content" rows={10} className={inputClass} {...register('content')} />
          {errors.content ? <p className="mt-1 text-xs text-[#DC2626]">{errors.content.message}</p> : null}
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-[#0E2A5E] cursor-pointer">
          <input type="checkbox" className="h-4 w-4 accent-[#0E2A5E]" {...register('isActive')} />
          Published (visible on public website)
        </label>

        <div className="flex gap-3 pt-2">
          <Button type="submit" variant="primary" isLoading={isSubmitting || createMutation.isPending || updateMutation.isPending}>
            {isEdit ? 'Save Changes' : 'Publish Article'}
          </Button>
          <Button variant="secondary" to="/admin/articles">
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
