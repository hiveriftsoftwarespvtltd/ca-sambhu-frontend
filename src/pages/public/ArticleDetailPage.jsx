import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Calendar, Clock, User } from 'lucide-react';
import { toast } from 'sonner';
import { Container, Section } from '@/components/layout/LayoutPrimitives';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { Button } from '@/components/common/Button';
import { ConsultationCTA } from '@/components/common/ConsultationCTA';
import { PageSkeleton } from '@/components/feedback/Skeleton';
import { ErrorState } from '@/components/feedback/StateBlocks';
import { SEO } from '@/components/seo/SEO';
import { useArticleBySlug } from '@/features/articles/useArticles';
import { formatDate, sanitizeHtml, resolveImageUrl } from '@/utils/format';

function renderMarkdownLike(content = '') {
  // Simple, safe formatting for plain/markdown text from backend, sanitized via DOMPurify
  const hasHtmlTags = /<[a-z][\s\S]*>/i.test(content);
  if (hasHtmlTags) {
    return sanitizeHtml(content);
  }
  const html = String(content)
    .split(/\n{2,}/)
    .map((block) => {
      const trimmed = block.trim();
      if (trimmed.startsWith('## ')) {
        return `<h2>${trimmed.slice(3)}</h2>`;
      }
      if (trimmed.startsWith('### ')) {
        return `<h3>${trimmed.slice(4)}</h3>`;
      }
      return `<p>${trimmed.replace(/\n/g, '<br/>')}</p>`;
    })
    .join('');
  return sanitizeHtml(html);
}

export function ArticleDetailPage() {
  const { slug } = useParams();
  const query = useArticleBySlug(slug);
  const article = query.data;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Article link copied.');
    } catch {
      toast.error('Unable to copy link.');
    }
  };

  if (query.isLoading) return <PageSkeleton />;

  if (query.isError || !article) {
    return (
      <Section>
        <Container className="max-w-2xl">
          <ErrorState
            title="Article not found"
            message={query.error?.message || 'The requested article could not be loaded.'}
            onRetry={() => query.refetch()}
          />
          <div className="mt-6 text-center">
            <Button variant="secondary" to="/blog">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Insights
            </Button>
          </div>
        </Container>
      </Section>
    );
  }

  const safeContentHtml = renderMarkdownLike(article.content);

  return (
    <>
      <SEO
        title={article.title}
        description={article.excerpt}
        path={`/blog/${article.slug}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          author: article.author ? { '@type': 'Organization', name: article.author } : undefined,
        }}
      />

      <section className="bg-[#071A3E] py-12 text-white md:py-16">
        <Container className="max-w-4xl">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Insights', to: '/blog' },
              { label: article.title },
            ]}
            light
          />
          <span className="inline-block rounded-full bg-[#F4761C] px-3 py-1 text-xs font-bold text-[#071A3E]">
            {article.category}
          </span>
          <h1 className="mt-4 heading-h1 text-white">{article.title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-slate-200">
            {article.author ? (
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4" aria-hidden="true" />
                {article.author}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {article.date || formatDate(article.createdAt)}
            </span>
            {article.readTime ? (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {article.readTime}
              </span>
            ) : null}
          </div>
        </Container>
      </section>

      <Section>
        <Container className="max-w-4xl">
          {article.featuredImage ? (
            <div className="mb-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#CDD9F0] bg-slate-100">
              <img
                src={resolveImageUrl(article.featuredImage)}
                alt={article.title}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}

          <article
            className="prose-article rounded-2xl border border-[#CDD9F0] bg-white p-7 md:p-10"
            dangerouslySetInnerHTML={{ __html: safeContentHtml }}
          />

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E2A5E] hover:text-[#E0650E]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all articles
            </Link>
            <Button variant="secondary" size="sm" onClick={handleCopyLink}>
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Copy Article Link
            </Button>
          </div>
        </Container>
      </Section>

      <ConsultationCTA />
    </>
  );
}
