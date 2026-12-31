import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const SITE_URL = 'https://shambhukumar.co.in';
const API_URL = process.env.VITE_API_URL || 'http://127.0.0.1:7006/shambhu_api';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

const STATIC_PAGES = [
  {
    path: '/',
    title: 'Shambhu Kumar & Co. | Chartered Accountants & Financial Advisory',
    description:
      'Professional audit & assurance, taxation advisory, financial advisory, Virtual CFO, MSME funding, and startup advisory services for Indian businesses.',
    h1: 'Financial Clarity. Strategic Direction. Sustainable Growth.',
    summary:
      'Shambhu Kumar & Co., Chartered Accountants delivers structured audit, taxation, financial advisory, Virtual CFO, MSME funding, and startup advisory services.',
    schemaType: 'WebPage',
  },
  {
    path: '/about',
    title: 'About Us | Shambhu Kumar & Co.',
    description:
      'Learn about Shambhu Kumar & Co., Chartered Accountants, our advisory philosophy, service expertise, and commitment to regulatory compliance.',
    h1: 'About Shambhu Kumar & Co.',
    summary:
      'Independent Chartered Accountancy practice supporting businesses with structured audit, taxation, compliance, and financial advisory.',
    schemaType: 'AboutPage',
  },
  {
    path: '/services',
    title: 'Our Services | Shambhu Kumar & Co.',
    description:
      'Explore six core Chartered Accountancy and financial advisory practice areas: Audit & Assurance, Taxation, Financial Advisory, Virtual CFO, MSME Funding, and Startup Advisory.',
    h1: 'Our Core Services',
    summary:
      'Comprehensive audit, taxation, compliance, funding, Virtual CFO, and startup advisory engagements.',
    schemaType: 'WebPage',
  },
  {
    path: '/services/audit-assurance',
    title: 'Audit & Assurance Services | Shambhu Kumar & Co.',
    description:
      'Statutory, internal, tax, GST, management, due diligence, concurrent, stock, and forensic audit engagements.',
    h1: 'Audit & Assurance',
    summary:
      'Independent examination, regulatory assurance, and internal control evaluation for businesses and regulated entities.',
    schemaType: 'Service',
  },
  {
    path: '/services/taxation-advisory',
    title: 'Taxation Advisory Services | Shambhu Kumar & Co.',
    description:
      'Income tax, corporate tax, GST advisory & compliance, TDS compliance, startup tax planning, and assessment representation.',
    h1: 'Taxation Advisory',
    summary:
      'Direct and indirect tax planning, compliance management, and representation within applicable Indian tax law.',
    schemaType: 'Service',
  },
  {
    path: '/services/financial-advisory',
    title: 'Financial Advisory Services | Shambhu Kumar & Co.',
    description:
      'Business financial planning, reporting, cash flow management, capital advisory, business valuation, and risk management.',
    h1: 'Financial Advisory',
    summary:
      'Data-driven financial planning, valuation, reporting, and capital advisory for sustainable decision-making.',
    schemaType: 'Service',
  },
  {
    path: '/services/virtual-cfo',
    title: 'Virtual CFO Services | Shambhu Kumar & Co.',
    description:
      'Budgeting, forecasting, monthly MIS reporting, cash flow governance, investor readiness, and cost control for scaling businesses.',
    h1: 'Virtual CFO',
    summary:
      'Strategic part-time finance leadership, governance, and reporting for startups and growing enterprises.',
    schemaType: 'Service',
  },
  {
    path: '/services/msme-funding-advisory',
    title: 'MSME Funding Advisory | Shambhu Kumar & Co.',
    description:
      'Business loan advisory, working capital funding, Udyam & scheme guidance, CGTMSE advisory, project finance, and CMA/DPR preparation.',
    h1: 'MSME Funding Advisory',
    summary:
      'Structured debt advisory, project finance, and working capital documentation readiness for MSMEs.',
    schemaType: 'Service',
  },
  {
    path: '/services/startup-advisory',
    title: 'Startup Advisory Services | Shambhu Kumar & Co.',
    description:
      'Entity structuring, incorporation, Startup India & DPIIT recognition support, fundraising readiness, valuation, and compliance.',
    h1: 'Startup Advisory',
    summary:
      'Incorporation, structuring, compliance, valuation, and financial planning support for founders.',
    schemaType: 'Service',
  },
  {
    path: '/industries',
    title: 'Industries We Serve | Shambhu Kumar & Co.',
    description:
      'Audit, taxation, compliance, and financial advisory tailored to manufacturing, IT, e-commerce, healthcare, real estate, logistics, startups, and MSMEs.',
    h1: 'Industries We Serve',
    summary:
      'Sector-aware accounting, audit, and tax advisory built around the operational realities of 12 business verticals.',
    schemaType: 'WebPage',
  },
  {
    path: '/blog',
    title: 'Insights & Blog | Shambhu Kumar & Co.',
    description:
      'Practical articles and regulatory updates on GST, income tax planning, corporate compliance, and startup finance in India.',
    h1: 'Insights & Articles',
    summary:
      'Knowledge center covering GST, income tax regimes, corporate incorporation, and compliance updates.',
    schemaType: 'CollectionPage',
  },
  {
    path: '/tools',
    title: 'Financial Tools | Shambhu Kumar & Co.',
    description:
      'Free browser-based financial calculation utilities including an interactive GST Calculator for Indian businesses.',
    h1: 'Financial Tools',
    summary:
      'Browser-based calculation utilities for quick GST estimation and planning.',
    schemaType: 'WebPage',
  },
  {
    path: '/tools/gst-calculator',
    title: 'GST Calculator — Exclusive & Inclusive | Shambhu Kumar & Co.',
    description:
      'Free GST Exclusive and GST Inclusive calculator with paise-reconciled CGST, SGST/UTGST, and IGST breakdowns in INR.',
    h1: 'GST Calculator',
    summary:
      'Instant GST-exclusive and GST-inclusive calculations with intra-state and inter-state tax breakdowns.',
    schemaType: 'WebApplication',
  },
  {
    path: '/contact',
    title: 'Contact Us | Shambhu Kumar & Co.',
    description:
      'Submit an audit, taxation, compliance, or advisory inquiry to Shambhu Kumar & Co., Chartered Accountants.',
    h1: 'Contact Our Practice',
    summary:
      'Reach out with your audit, taxation, compliance, or financial advisory requirements.',
    schemaType: 'ContactPage',
  },
  {
    path: '/consultation',
    title: 'Schedule a Consultation | Shambhu Kumar & Co.',
    description:
      'Request a confidential consultation with Shambhu Kumar & Co., Chartered Accountants for taxation, audit, or advisory guidance.',
    h1: 'Schedule a Consultation',
    summary:
      'Select your service topic and preferred date/time to request a confidential discussion.',
    schemaType: 'ContactPage',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Shambhu Kumar & Co.',
    description: 'Privacy Policy governing inquiry data submitted on shambhukumar.co.in.',
    h1: 'Privacy Policy',
    summary: 'How inquiry contact details are collected and used solely to respond to requests.',
    schemaType: 'WebPage',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms & Conditions | Shambhu Kumar & Co.',
    description: 'Terms and Conditions for accessing information and tools on shambhukumar.co.in.',
    h1: 'Terms & Conditions',
    summary: 'General informational notice and engagement terms.',
    schemaType: 'WebPage',
  },
  {
    path: '/disclaimer',
    title: 'Professional Disclaimer | Shambhu Kumar & Co.',
    description: 'Professional disclaimer regarding informational articles and GST calculator estimates.',
    h1: 'Professional Disclaimer',
    summary: 'Informational purpose disclaimer for website content and estimation tools.',
    schemaType: 'WebPage',
  },
];

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function fetchPublishedArticles() {
  try {
    const res = await fetch(`${API_URL.replace(/\/+$/, '')}/articles`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const list = Array.isArray(json?.data) ? json.data : Array.isArray(json) ? json : [];
    return list.filter((a) => a && a.slug && a.isActive !== false);
  } catch (err) {
    console.warn(`Warning: could not fetch articles from ${API_URL} (${err.message}).`);
    return [];
  }
}

function buildRouteHtml(baseHtml, page) {
  const canonicalUrl = page.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${page.path}`;
  const ogImage = page.image && /^https?:\/\//i.test(page.image) ? page.image : DEFAULT_IMAGE;
  const ogType = page.schemaType === 'BlogPosting' ? 'article' : 'website';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AccountingService',
        '@id': `${SITE_URL}/#organization`,
        name: 'Shambhu Kumar & Co., Chartered Accountants',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/android-chrome-512x512.png`,
        image: DEFAULT_IMAGE,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'Shambhu Kumar & Co., Chartered Accountants',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': page.schemaType,
        name: page.h1,
        headline: page.h1,
        description: page.description,
        url: canonicalUrl,
        ...(page.datePublished ? { datePublished: page.datePublished } : {}),
        ...(page.author ? { author: { '@type': 'Organization', name: page.author } } : {}),
      },
    ],
  };

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(page.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/i,
    `<meta property="og:type" content="${ogType}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
  );

  // Remove any previous injected SEO block if re-run
  html = html.replace(/<script id="skco-prerender-jsonld"[\s\S]*?<\/script>/i, '');
  html = html.replace(/<noscript id="skco-seo-fallback">[\s\S]*?<\/noscript>/i, '');

  const jsonLdTag = `<script id="skco-prerender-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
  html = html.replace('</head>', `  ${jsonLdTag}\n  </head>`);

  const fallbackLinks = [
    ['/', 'Home'],
    ['/about', 'About Us'],
    ['/services', 'Services'],
    ['/services/audit-assurance', 'Audit & Assurance'],
    ['/services/taxation-advisory', 'Taxation Advisory'],
    ['/services/financial-advisory', 'Financial Advisory'],
    ['/services/virtual-cfo', 'Virtual CFO'],
    ['/services/msme-funding-advisory', 'MSME Funding Advisory'],
    ['/services/startup-advisory', 'Startup Advisory'],
    ['/industries', 'Industries'],
    ['/blog', 'Insights & Blog'],
    ['/tools/gst-calculator', 'GST Calculator'],
    ['/contact', 'Contact'],
    ['/consultation', 'Schedule Consultation'],
  ]
    .map(([href, label]) => `<a href="${href}">${escapeHtml(label)}</a>`)
    .join(' · ');

  const noscriptBlock = `<noscript id="skco-seo-fallback"><main><h1>${escapeHtml(page.h1)}</h1><p>${escapeHtml(page.summary)}</p><nav aria-label="Site links">${fallbackLinks}</nav></main></noscript>`;
  html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscriptBlock}`);

  return html;
}

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('Error: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const articles = await fetchPublishedArticles();

const allPages = [
  ...STATIC_PAGES,
  ...articles.map((a) => ({
    path: `/blog/${a.slug}`,
    title: `${a.title} | Shambhu Kumar & Co.`,
    description: a.excerpt || a.title,
    h1: a.title,
    summary: a.excerpt || a.title,
    image: a.featuredImage,
    author: a.author || 'Shambhu Kumar & Co., Chartered Accountants',
    datePublished: a.createdAt ? new Date(a.createdAt).toISOString().split('T')[0] : undefined,
    schemaType: 'BlogPosting',
  })),
];

for (const page of allPages) {
  const html = buildRouteHtml(baseHtml, page);
  const targetDir = page.path === '/' ? distDir : path.join(distDir, page.path.replace(/^\/+/, ''));
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
}

// Generate branded dist/404.html for true HTTP 404 responses in Nginx (no soft 404)
let notFoundHtml = baseHtml;
notFoundHtml = notFoundHtml.replace(/<title>[\s\S]*?<\/title>/i, '<title>Page Not Found | Shambhu Kumar &amp; Co.</title>');
notFoundHtml = notFoundHtml.replace(
  /<meta\s+name="robots"[\s\S]*?\/>/i,
  '<meta name="robots" content="noindex, nofollow" />',
);
notFoundHtml = notFoundHtml.replace(/<link\s+rel="canonical"[\s\S]*?\/>/i, '');
notFoundHtml = notFoundHtml.replace(
  '<div id="root"></div>',
  '<div id="root"></div>\n    <noscript><main><h1>404 — Page Not Found</h1><p>The requested page could not be found.</p><p><a href="/">Return to Homepage</a></p></main></noscript>',
);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

console.log(`Prerendered SEO HTML for ${allPages.length} routes (${articles.length} dynamic articles) + 404.html into dist/.`);
