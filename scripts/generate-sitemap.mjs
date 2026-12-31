import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const SITE_URL = 'https://shambhukumar.co.in';
const API_URL = process.env.VITE_API_URL || 'http://127.0.0.1:7006/shambhu_api';

const STATIC_ROUTES = [
  { loc: '/', changefreq: 'weekly', priority: '1.0' },
  { loc: '/about', changefreq: 'monthly', priority: '0.8' },
  { loc: '/services', changefreq: 'weekly', priority: '0.9' },
  { loc: '/services/audit-assurance', changefreq: 'monthly', priority: '0.9' },
  { loc: '/services/taxation-advisory', changefreq: 'monthly', priority: '0.9' },
  { loc: '/services/financial-advisory', changefreq: 'monthly', priority: '0.9' },
  { loc: '/services/virtual-cfo', changefreq: 'monthly', priority: '0.9' },
  { loc: '/services/msme-funding-advisory', changefreq: 'monthly', priority: '0.9' },
  { loc: '/services/startup-advisory', changefreq: 'monthly', priority: '0.9' },
  { loc: '/industries', changefreq: 'monthly', priority: '0.8' },
  { loc: '/blog', changefreq: 'weekly', priority: '0.8' },
  { loc: '/tools', changefreq: 'monthly', priority: '0.7' },
  { loc: '/tools/gst-calculator', changefreq: 'monthly', priority: '0.8' },
  { loc: '/contact', changefreq: 'monthly', priority: '0.8' },
  { loc: '/consultation', changefreq: 'monthly', priority: '0.8' },
  { loc: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
  { loc: '/terms-and-conditions', changefreq: 'yearly', priority: '0.3' },
  { loc: '/disclaimer', changefreq: 'yearly', priority: '0.3' },
];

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
    console.warn(`Warning: could not fetch articles from ${API_URL} (${err.message}). Generating static routes only.`);
    return [];
  }
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const articles = await fetchPublishedArticles();
const urls = [
  ...STATIC_ROUTES.map((r) => ({
    loc: `${SITE_URL}${r.loc}`,
    changefreq: r.changefreq,
    priority: r.priority,
  })),
  ...articles.map((a) => {
    const lastmod = a.updatedAt || a.createdAt;
    const formatted = lastmod ? new Date(lastmod).toISOString().split('T')[0] : null;
    return {
      loc: `${SITE_URL}/blog/${encodeURIComponent(a.slug)}`,
      lastmod: formatted,
      changefreq: 'monthly',
      priority: '0.7',
    };
  }),
];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((u) => {
    const lines = [
      '  <url>',
      `    <loc>${escapeXml(u.loc)}</loc>`,
      ...(u.lastmod ? [`    <lastmod>${escapeXml(u.lastmod)}</lastmod>`] : []),
      `    <changefreq>${u.changefreq}</changefreq>`,
      `    <priority>${u.priority}</priority>`,
      '  </url>',
    ];
    return lines.join('\n');
  }),
  '</urlset>',
  '',
].join('\n');

const outPath = path.join(rootDir, 'public/sitemap.xml');
fs.writeFileSync(outPath, xml, 'utf-8');
console.log(`Generated public/sitemap.xml with ${urls.length} URLs (${articles.length} dynamic articles).`);
