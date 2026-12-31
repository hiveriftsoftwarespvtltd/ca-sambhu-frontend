import DOMPurify from 'dompurify';
import config from '@/config/config';

/**
 * Ensures /uploads/* URLs always resolve against the active backend origin
 * (handles legacy localhost:4005 or wrong-domain URLs saved in DB).
 */
export function resolveImageUrl(url = '') {
  if (!url) return '';
  const trimmed = String(url).trim();
  const uploadMatch = trimmed.match(/\/uploads\/([^?#]+)/i);
  if (uploadMatch) {
    const filename = uploadMatch[1];
    if (config.IS_LOCAL) {
      return `/uploads/${filename}`;
    }
    try {
      const apiOrigin = new URL(config.API_BASE_URL).origin;
      return `${apiOrigin}/uploads/${filename}`;
    } catch {
      return `https://api.shambhukumar.co.in/uploads/${filename}`;
    }
  }
  return trimmed;
}

export function formatINR(amount, { decimals = 2 } = {}) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '₹0.00';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}

export function sanitizeHtml(rawHtml = '') {
  return DOMPurify.sanitize(String(rawHtml), {
    USE_PROFILES: { html: true },
  });
}

export function slugify(text = '') {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return String(dateString);
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function isValidExternalUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
