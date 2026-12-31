import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { Container, Section } from '@/components/layout/LayoutPrimitives';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { CardGridSkeleton } from '@/components/feedback/Skeleton';
import { ErrorState, EmptyState } from '@/components/feedback/StateBlocks';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { SEO } from '@/components/seo/SEO';
import { IMAGES, getArticleFallbackImage } from '@/config/images.config';
import { useArticles } from '@/features/articles/useArticles';
import { formatDate, cn, resolveImageUrl } from '@/utils/format';

const CATEGORIES = ['All', 'GST', 'Tax Planning', 'Startups', 'Income Tax', 'Company Law', 'Audit'];

export function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const urlSearch = searchParams.get('search') || '';
  const [searchInput, setSearchInput] = useState(urlSearch);

  useEffect(() => {
    const timer = setTimeout(() => {
      const next = new URLSearchParams(searchParams);
      if (searchInput.trim()) {
        next.set('search', searchInput.trim());
      } else {
        next.delete('search');
      }
      setSearchParams(next, { replace: true });
    }, 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const setCategory = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat && cat !== 'All') {
      next.set('category', cat);
    } else {
      next.delete('category');
    }
    setSearchParams(next, { replace: true });
  };

  const articlesQuery = useArticles({ category: activeCategory, search: urlSearch });
  const articles = articlesQuery.data || [];

  return (
    <>
      <SEO
        title="Insights & Blog"
        description="Articles and regulatory updates on GST, income tax, audit, corporate compliance, and startups."
        path="/blog"
      />
      <section className="relative overflow-hidden bg-[#071A3E] py-16 text-white">
        <img
          src={IMAGES.pages.articlesHero}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071A3E]/88 via-[#0E2A5E]/65 to-[#071A3E]/38"
          aria-hidden="true"
        />
        <Container className="relative">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Insights & Blog' }]} light />
          <h1 className="heading-h1 text-white">Insights &amp; Articles</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200">
            Practical guides covering GST, income tax planning, corporate compliance, and startup
            finance.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          {/* Filters */}
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'min-h-[38px] rounded-full border px-4 text-sm font-medium transition-colors cursor-pointer',
                    activeCategory === cat
                      ? 'border-[#0E2A5E] bg-[#0E2A5E] text-white'
                      : 'border-[#D0D5DD] bg-white text-[#3D5080] hover:bg-[#F0F5FC] hover:text-[#0E2A5E]',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="w-full min-h-[42px] rounded-lg border border-[#D0D5DD] bg-white pl-9 pr-3 text-sm text-[#0E2A5E] focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15"
              />
            </div>
          </div>

          {articlesQuery.isLoading ? (
            <CardGridSkeleton count={6} />
          ) : articlesQuery.isError ? (
            <ErrorState
              message={articlesQuery.error?.message || 'Unable to load articles.'}
              onRetry={() => articlesQuery.refetch()}
            />
          ) : articles.length === 0 ? (
            <EmptyState
              title="No matching articles"
              message="Try clearing your search or selecting a different category."
              actionLabel="Reset Filters"
              onAction={() => {
                setSearchInput('');
                setSearchParams({}, { replace: true });
              }}
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <article
                  key={article._id || article.slug}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#CDD9F0] bg-white transition-shadow hover:shadow-md"
                >
                  <OptimizedImage
                    src={resolveImageUrl(article.featuredImage) || getArticleFallbackImage(article.category)}
                    fallbackSrc={getArticleFallbackImage(article.category)}
                    alt={article.title}
                    width={800}
                    height={450}
                    aspectRatio="16 / 9"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-[#F0F5FC] px-2.5 py-0.5 font-semibold text-[#0E2A5E]">
                        {article.category}
                      </span>
                      <span className="text-[#667085]">
                        {article.date || formatDate(article.createdAt)}
                      </span>
                      {article.readTime ? (
                        <span className="text-[#667085]">· {article.readTime}</span>
                      ) : null}
                    </div>
                    <h2 className="mt-3 text-lg font-bold leading-snug text-[#0E2A5E]">
                      <Link to={`/blog/${article.slug}`} className="hover:text-[#E0650E]">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm text-[#3D5080]">
                      {article.excerpt}
                    </p>
                    <Link
                      to={`/blog/${article.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E2A5E] hover:text-[#E0650E]"
                    >
                      Read Article
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
