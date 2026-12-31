# 11 — React Rendering & Route-Level Prerender Audit

## Rendering Architecture
- **App Runtime:** React 19 + Vite SPA (CSR for interactive navigation, no Next.js migration).
- **SEO Initial HTML Layer (`scripts/prerender-seo.mjs`):** Automatically runs at the end of `npm run build` and generates a distinct `dist/<route>/index.html` for **every public sitemap route** (18 static routes + live backend `/blog/:slug` articles).
- Each generated HTML file contains its own unique `<title>`, `<meta name="description">`, self-referencing HTTPS `<link rel="canonical">`, Open Graph tags, Twitter Card tags, Schema.org `@graph` JSON-LD, and a semantic `<noscript>` fallback with real `<h1>`, summary, and crawlable `<a href>` internal links.
- `SEO.jsx` cleans up `#skco-prerender-jsonld` on client-side navigation to avoid duplicate JSON-LD scripts after React mounts.
