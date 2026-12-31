import { Link } from 'react-router-dom';
import { FileText, MessageSquare, HelpCircle, CalendarClock, Download, ArrowRight } from 'lucide-react';
import { useArticlesAdmin } from '@/features/articles/useArticles';
import { useConsultationsAdmin } from '@/features/consultations/useConsultations';
import { useFaqsAdmin } from '@/features/faqs/useFaqs';
import { useComplianceAdmin } from '@/features/compliance/useCompliance';
import { useDownloadsAdmin } from '@/features/downloads/useDownloads';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SEO } from '@/components/seo/SEO';
import { formatDate } from '@/utils/format';

export function AdminDashboardPage() {
  const articles = useArticlesAdmin();
  const consultations = useConsultationsAdmin();
  const faqs = useFaqsAdmin();
  const compliance = useComplianceAdmin();
  const downloads = useDownloadsAdmin();

  const consultationList = consultations.data || [];
  const pendingCount = consultationList.filter(
    (c) => String(c.status).toLowerCase() === 'pending',
  ).length;

  const stats = [
    { label: 'Articles', value: articles.isLoading ? '…' : (articles.data?.length ?? 0), icon: FileText, to: '/admin/articles' },
    { label: 'Consultations', value: consultations.isLoading ? '…' : consultationList.length, icon: MessageSquare, to: '/admin/consultations' },
    { label: 'Pending Enquiries', value: consultations.isLoading ? '…' : pendingCount, icon: MessageSquare, to: '/admin/consultations' },
    { label: 'FAQs', value: faqs.isLoading ? '…' : (faqs.data?.length ?? 0), icon: HelpCircle, to: '/admin/faqs' },
    { label: 'Compliance Items', value: compliance.isLoading ? '…' : (compliance.data?.length ?? 0), icon: CalendarClock, to: '/admin/compliance' },
    { label: 'Downloads', value: downloads.isLoading ? '…' : (downloads.data?.length ?? 0), icon: Download, to: '/admin/downloads' },
  ];

  const recentConsultations = consultationList.slice(0, 5);
  const recentArticles = (articles.data || []).slice(0, 5);

  return (
    <div className="space-y-8">
      <SEO title="Admin Dashboard" path="/admin" noIndex />
      <div>
        <h1 className="heading-h2 text-[#0E2A5E]">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-[#667085]">
          Live record counts loaded directly from the backend API.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              to={stat.to}
              className="flex items-center justify-between rounded-2xl border border-[#CDD9F0] bg-white p-5 transition-shadow hover:shadow-md"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-3xl font-extrabold text-[#0E2A5E] tabular-nums">
                  {stat.value}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F5FC] text-[#0E2A5E]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Consultations */}
        <div className="rounded-2xl border border-[#CDD9F0] bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0E2A5E]">Recent Consultations</h2>
            <Link to="/admin/consultations" className="inline-flex items-center gap-1 text-xs font-semibold text-[#E0650E]">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {recentConsultations.length === 0 ? (
            <p className="text-sm text-[#667085]">No consultation enquiries yet.</p>
          ) : (
            <ul className="divide-y divide-[#CDD9F0]">
              {recentConsultations.map((c) => (
                <li key={c._id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#0E2A5E]">{c.name}</p>
                    <p className="truncate text-xs text-[#667085]">{c.topic} · {c.date}</p>
                  </div>
                  <StatusBadge status={c.status || 'Pending'} />
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent Articles */}
        <div className="rounded-2xl border border-[#CDD9F0] bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0E2A5E]">Recent Articles</h2>
            <Link to="/admin/articles" className="inline-flex items-center gap-1 text-xs font-semibold text-[#E0650E]">
              Manage <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {recentArticles.length === 0 ? (
            <p className="text-sm text-[#667085]">No articles found.</p>
          ) : (
            <ul className="divide-y divide-[#CDD9F0]">
              {recentArticles.map((a) => (
                <li key={a._id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#0E2A5E]">{a.title}</p>
                    <p className="text-xs text-[#667085]">
                      {a.category} · {a.date || formatDate(a.createdAt)}
                    </p>
                  </div>
                  <StatusBadge status={a.isActive ? 'active' : 'inactive'} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
