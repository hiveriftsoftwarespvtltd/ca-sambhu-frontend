export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    ME: '/auth/me',
  },
  ARTICLES: {
    BASE: '/articles',
    ADMIN_ALL: '/articles/admin/all',
    BY_SLUG: (slug) => `/articles/slug/${encodeURIComponent(slug)}`,
    BY_ID: (id) => `/articles/${encodeURIComponent(id)}`,
    SEED: '/articles/seed',
  },
  INSIGHTS: {
    BASE: '/insights',
    ADMIN_ALL: '/insights/admin/all',
    BY_SLUG: (slug) => `/insights/slug/${encodeURIComponent(slug)}`,
    BY_ID: (id) => `/insights/${encodeURIComponent(id)}`,
  },
  CONSULTATIONS: {
    BASE: '/consultations',
    ADMIN_ALL: '/consultations/admin/all',
    BY_ID: (id) => `/consultations/${encodeURIComponent(id)}`,
  },
  FAQS: {
    BASE: '/faqs',
    ADMIN_ALL: '/faqs/admin/all',
    BY_ID: (id) => `/faqs/${encodeURIComponent(id)}`,
  },
  DOWNLOADS: {
    BASE: '/downloads',
    ADMIN_ALL: '/downloads/admin/all',
    BY_ID: (id) => `/downloads/${encodeURIComponent(id)}`,
  },
  COMPLIANCE: {
    BASE: '/compliance',
    ADMIN_ALL: '/compliance/admin/all',
    BY_ID: (id) => `/compliance/${encodeURIComponent(id)}`,
  },
  UPLOAD: {
    BASE: '/upload',
  },
  HERO_SLIDES: {
    BASE: '/hero-slides',
    ADMIN_ALL: '/hero-slides/admin/all',
    BY_ID: (id) => `/hero-slides/${encodeURIComponent(id)}`,
    SEED: '/hero-slides/seed',
  },
};
