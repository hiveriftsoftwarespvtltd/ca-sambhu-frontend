# 01 — SEO Audit Report (`shambhukumar.co.in`)

## Baseline Gaps Identified
1. **Missing Open Graph & Twitter tags in initial HTML & `SEO.jsx`:** No `og:url`, `og:image`, `og:image:alt`, `og:site_name`, `og:locale`, or `twitter:card` tags.
2. **Missing Branded Social Sharing Image:** No `1200×630` `og-image.png` asset in `public/`.
3. **Static Sitemap Only:** `public/sitemap.xml` lacked dynamic article URLs and `lastmod` dates.
4. **No Automated SEO Validation:** No script to catch missing metadata, localhost canonical leaks, private routes in sitemap, or missing favicons.
5. **CSR Architecture Note:** React/Vite is client-rendered; initial HTML now includes complete default SEO, Open Graph, Twitter Card, canonical, and favicon tags. Route-level prerendering/SSG can be added later if server-side crawler rendering is required for dynamic `/blog/:slug` routes.
