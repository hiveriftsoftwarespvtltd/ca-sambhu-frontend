import { Suspense, lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { AdminLayout } from '@/layouts/AdminLayout';
import { AdminRoute, GuestRoute, ProtectedRoute } from '@/guards/RouteGuards';
import { PageSkeleton } from '@/components/feedback/Skeleton';

const HomePage = lazy(() => import('@/pages/public/HomePage').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('@/pages/public/AboutPage').then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() => import('@/pages/public/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const ServiceDetailPage = lazy(() =>
  import('@/pages/public/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })),
);
const IndustriesPage = lazy(() =>
  import('@/pages/public/IndustriesPage').then((m) => ({ default: m.IndustriesPage })),
);
const BlogPage = lazy(() => import('@/pages/public/BlogPage').then((m) => ({ default: m.BlogPage })));
const ArticleDetailPage = lazy(() =>
  import('@/pages/public/ArticleDetailPage').then((m) => ({ default: m.ArticleDetailPage })),
);
const GstCalculatorPage = lazy(() =>
  import('@/pages/public/GstCalculatorPage').then((m) => ({ default: m.GstCalculatorPage })),
);
const ToolsOverviewPage = lazy(() =>
  import('@/pages/public/GstCalculatorPage').then((m) => ({ default: m.ToolsOverviewPage })),
);
const ContactPage = lazy(() =>
  import('@/pages/public/ContactConsultationPages').then((m) => ({ default: m.ContactPage })),
);
const ConsultationPage = lazy(() =>
  import('@/pages/public/ContactConsultationPages').then((m) => ({ default: m.ConsultationPage })),
);
const PrivacyPolicyPage = lazy(() =>
  import('@/pages/public/LegalAndErrorPages').then((m) => ({ default: m.PrivacyPolicyPage })),
);
const TermsPage = lazy(() =>
  import('@/pages/public/LegalAndErrorPages').then((m) => ({ default: m.TermsPage })),
);
const DisclaimerPage = lazy(() =>
  import('@/pages/public/LegalAndErrorPages').then((m) => ({ default: m.DisclaimerPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/public/LegalAndErrorPages').then((m) => ({ default: m.NotFoundPage })),
);
const ForbiddenPage = lazy(() =>
  import('@/pages/public/LegalAndErrorPages').then((m) => ({ default: m.ForbiddenPage })),
);

const LoginPage = lazy(() => import('@/pages/auth/AuthPages').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('@/pages/auth/AuthPages').then((m) => ({ default: m.RegisterPage })));
const ProfilePage = lazy(() => import('@/pages/auth/AuthPages').then((m) => ({ default: m.ProfilePage })));

const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
);
const AdminHeroSlidesPage = lazy(() =>
  import('@/pages/admin/AdminHeroSlidesPage').then((m) => ({ default: m.AdminHeroSlidesPage })),
);
const AdminArticlesPage = lazy(() =>
  import('@/pages/admin/AdminArticlesPage').then((m) => ({ default: m.AdminArticlesPage })),
);
const AdminArticleFormPage = lazy(() =>
  import('@/pages/admin/AdminArticleFormPage').then((m) => ({ default: m.AdminArticleFormPage })),
);
const AdminConsultationsPage = lazy(() =>
  import('@/pages/admin/AdminConsultationsPage').then((m) => ({ default: m.AdminConsultationsPage })),
);
const AdminFaqsPage = lazy(() =>
  import('@/pages/admin/AdminFaqsPage').then((m) => ({ default: m.AdminFaqsPage })),
);
const AdminCompliancePage = lazy(() =>
  import('@/pages/admin/AdminCompliancePage').then((m) => ({ default: m.AdminCompliancePage })),
);
const AdminDownloadsPage = lazy(() =>
  import('@/pages/admin/AdminDownloadsPage').then((m) => ({ default: m.AdminDownloadsPage })),
);

function withSuspense(node) {
  return <Suspense fallback={<PageSkeleton />}>{node}</Suspense>;
}

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: withSuspense(<HomePage />) },
      { path: '/about', element: withSuspense(<AboutPage />) },
      { path: '/services', element: withSuspense(<ServicesPage />) },
      { path: '/services/:slug', element: withSuspense(<ServiceDetailPage />) },
      { path: '/industries', element: withSuspense(<IndustriesPage />) },
      { path: '/blog', element: withSuspense(<BlogPage />) },
      { path: '/articles', element: <Navigate to="/blog" replace /> },
      { path: '/blog/:slug', element: withSuspense(<ArticleDetailPage />) },
      { path: '/tools', element: withSuspense(<ToolsOverviewPage />) },
      { path: '/tools/gst-calculator', element: withSuspense(<GstCalculatorPage />) },
      { path: '/contact', element: withSuspense(<ContactPage />) },
      { path: '/consultation', element: withSuspense(<ConsultationPage />) },
      { path: '/privacy-policy', element: withSuspense(<PrivacyPolicyPage />) },
      { path: '/terms-and-conditions', element: withSuspense(<TermsPage />) },
      { path: '/disclaimer', element: withSuspense(<DisclaimerPage />) },
      {
        path: '/account/profile',
        element: <ProtectedRoute>{withSuspense(<ProfilePage />)}</ProtectedRoute>,
      },
      { path: '/403', element: withSuspense(<ForbiddenPage />) },
      { path: '/404', element: withSuspense(<NotFoundPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: '/login',
        element: <GuestRoute>{withSuspense(<LoginPage />)}</GuestRoute>,
      },
      { path: '/register', element: withSuspense(<RegisterPage />) },
    ],
  },
  {
    path: '/admin',
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      { index: true, element: withSuspense(<AdminDashboardPage />) },
      { path: 'hero-slides', element: withSuspense(<AdminHeroSlidesPage />) },
      { path: 'articles', element: withSuspense(<AdminArticlesPage />) },
      { path: 'articles/create', element: withSuspense(<AdminArticleFormPage />) },
      { path: 'articles/:id/edit', element: withSuspense(<AdminArticleFormPage />) },
      { path: 'consultations', element: withSuspense(<AdminConsultationsPage />) },
      { path: 'enquiries', element: <Navigate to="/admin/consultations" replace /> },
      { path: 'faqs', element: withSuspense(<AdminFaqsPage />) },
      { path: 'compliance', element: withSuspense(<AdminCompliancePage />) },
      { path: 'downloads', element: withSuspense(<AdminDownloadsPage />) },
      { path: 'profile', element: withSuspense(<ProfilePage />) },
    ],
  },
]);
