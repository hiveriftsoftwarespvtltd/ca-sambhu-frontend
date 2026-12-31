import BRAND from '@/config/brand.config';

const PRODUCTION_SITE_URL = 'https://shambhukumar.co.in';

export const SEO_CONFIG = Object.freeze({
  siteUrl: (import.meta.env.VITE_SITE_URL || PRODUCTION_SITE_URL).replace(/\/+$/, ''),
  productionUrl: PRODUCTION_SITE_URL,
  siteName: BRAND.fullTitle,
  shortName: BRAND.firmName,
  locale: 'en_IN',
  defaultTitle: `${BRAND.firmName} | Chartered Accountants & Financial Advisory`,
  defaultDescription:
    'Professional audit & assurance, taxation advisory, financial advisory, Virtual CFO, MSME funding, and startup advisory services for Indian businesses.',
  defaultImage: `${PRODUCTION_SITE_URL}/og-image.png`,
  defaultImageAlt: `${BRAND.fullTitle} — Chartered Accountants & Financial Advisory`,
  twitterCard: 'summary_large_image',
  organizationId: `${PRODUCTION_SITE_URL}/#organization`,
  websiteId: `${PRODUCTION_SITE_URL}/#website`,
});

export function buildCanonicalUrl(path = '/') {
  const base = SEO_CONFIG.siteUrl.includes('localhost')
    ? SEO_CONFIG.productionUrl
    : SEO_CONFIG.siteUrl;
  const cleanPath = String(path || '/').split('?')[0].split('#')[0];
  const normalized = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  if (normalized === '/') return `${base}/`;
  return `${base}${normalized.replace(/\/+$/, '')}`;
}

export function buildOrganizationSchema() {
  return {
    '@type': 'AccountingService',
    '@id': SEO_CONFIG.organizationId,
    name: BRAND.fullTitle,
    url: `${SEO_CONFIG.productionUrl}/`,
    logo: `${SEO_CONFIG.productionUrl}/android-chrome-512x512.png`,
    image: SEO_CONFIG.defaultImage,
    ...(BRAND.email ? { email: BRAND.email } : {}),
    ...(BRAND.phone ? { telephone: BRAND.phone } : {}),
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    serviceType: [
      'Audit & Assurance',
      'Taxation Advisory',
      'Financial Advisory',
      'Virtual CFO',
      'MSME Funding Advisory',
      'Startup Advisory',
    ],
  };
}
