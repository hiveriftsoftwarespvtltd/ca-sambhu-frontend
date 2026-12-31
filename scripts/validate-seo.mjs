import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const errors = [];
const warnings = [];

const checkFile = (relPath) => {
  const full = path.join(rootDir, relPath);
  if (!fs.existsSync(full)) {
    errors.push(`Missing required SEO asset: ${relPath}`);
    return null;
  }
  return fs.readFileSync(full, 'utf-8');
};

// 1. Validate robots.txt
const robots = checkFile('public/robots.txt');
if (robots) {
  if (!/Sitemap:\s*https:\/\/shambhukumar\.co\.in\/sitemap\.xml/i.test(robots)) {
    errors.push('robots.txt missing production Sitemap directive');
  }
  if (!/Disallow:\s*\/admin/i.test(robots)) warnings.push('robots.txt does not disallow /admin');
}

// 2. Validate favicons & OG image
[
  'public/favicon.ico',
  'public/favicon-16x16.png',
  'public/favicon-32x32.png',
  'public/favicon-48x48.png',
  'public/apple-touch-icon.png',
  'public/android-chrome-192x192.png',
  'public/android-chrome-512x512.png',
  'public/site.webmanifest',
  'public/og-image.png',
].forEach((asset) => {
  if (!fs.existsSync(path.join(rootDir, asset))) {
    errors.push(`Missing brand/SEO file: ${asset}`);
  }
});

// 3. Validate sitemap.xml and every prerendered dist/<route>/index.html
const sitemap = checkFile('public/sitemap.xml');
const seenTitles = new Map();
const seenDescs = new Map();
const seenCanonicals = new Set();

if (sitemap) {
  if (!sitemap.includes('<urlset')) errors.push('sitemap.xml missing <urlset>');
  if (/localhost|127\.0\.0\.1/i.test(sitemap)) errors.push('sitemap.xml contains localhost URL');
  if (/shambhukumar\.co\.in\/(admin|login|register|account)(\/|<|\?|$)/i.test(sitemap)) {
    errors.push('sitemap.xml contains private/auth route');
  }

  const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  console.log(`Validating ${locs.length} sitemap routes against dist/ HTML...`);

  for (const loc of locs) {
    const routePath = new URL(loc).pathname;
    const htmlPath =
      routePath === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, routePath.replace(/^\/+/, ''), 'index.html');

    if (!fs.existsSync(htmlPath)) {
      errors.push(`Missing prerendered HTML for route: ${routePath} (${htmlPath})`);
      continue;
    }

    const html = fs.readFileSync(htmlPath, 'utf-8');
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const canonicalMatches = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]*)"/gi)];
    const hasJsonLd = html.includes('application/ld+json');
    const hasH1 = /<h1>[\s\S]*?<\/h1>/i.test(html);

    if (!titleMatch) errors.push(`${routePath}: missing <title>`);
    else {
      const t = titleMatch[1].trim();
      if (seenTitles.has(t)) errors.push(`${routePath}: duplicate <title> with ${seenTitles.get(t)}`);
      else seenTitles.set(t, routePath);
    }

    if (!descMatch || !descMatch[1].trim()) errors.push(`${routePath}: missing meta description`);
    else {
      const d = descMatch[1].trim();
      if (seenDescs.has(d)) errors.push(`${routePath}: duplicate meta description with ${seenDescs.get(d)}`);
      else seenDescs.set(d, routePath);
    }

    if (canonicalMatches.length !== 1) {
      errors.push(`${routePath}: expected exactly 1 canonical tag, found ${canonicalMatches.length}`);
    } else {
      const c = canonicalMatches[0][1].trim();
      if (c !== loc) errors.push(`${routePath}: canonical mismatch (got ${c}, expected ${loc})`);
      if (seenCanonicals.has(c)) errors.push(`${routePath}: duplicate canonical ${c}`);
      seenCanonicals.add(c);
    }

    if (!hasJsonLd) errors.push(`${routePath}: missing JSON-LD structured data`);
    if (!hasH1) errors.push(`${routePath}: missing <h1> in initial HTML fallback`);
    if (/localhost|127\.0\.0\.1/i.test(html)) errors.push(`${routePath}: contains localhost URL`);
  }
}

warnings.forEach((w) => console.warn(`WARN: ${w}`));
if (errors.length > 0) {
  errors.forEach((e) => console.error(`FAIL: ${e}`));
  process.exit(1);
}

console.log(`Route-level SEO validation PASSED (${seenCanonicals.size} unique routes, 0 errors).`);
