# 15 — Image Asset & Optimization Report

## Summary
- **Total local WebP assets generated:** 45 (stored under `src/assets/images/`)
- **Brand logo:** `src/assets/images/brand/logo.jpeg` (27.3 KB, verified JPEG — replace with official Shambhu Kumar & Co. logo before production release)
- **Optimization pipeline:** `sharp` resizing (`fit: "cover"`, `position: "attention"`) + WebP compression via `scripts/download-and-optimize-images.mjs`
- **Source attribution:** Curated corporate, finance, and industry photography downloaded from Unsplash (`images.unsplash.com`). Exact URLs and original/optimized byte counts are recorded in `scripts/image-manifest.json`.
- **Component & config:** Centralized static imports in `src/config/images.config.js`, rendered through `src/components/common/OptimizedImage.jsx` (explicit `width`/`height`, CSS `aspect-ratio`, native `loading="lazy"`, `fetchPriority="high"` on LCP hero only, safe fallback loop prevention).

## Key Measured Optimizations
| Asset | Dimensions | Original | Optimized WebP |
| :--- | :--- | ---: | ---: |
| `hero/financial-advisory.webp` | 1920×1080 | 273.4 KB | 68.4 KB |
| `hero/corporate-consultation.webp` | 1920×1080 | 242.6 KB | 65.7 KB |
| `hero/business-growth.webp` | 1920×1080 | 515.0 KB | 230.0 KB |
| `home/about-firm.webp` | 1000×800 | 122.1 KB | 37.8 KB |
| `home/why-choose-us.webp` | 1000×800 | 154.4 KB | 59.6 KB |
| `home/advisory-process.webp` | 1000×800 | 152.8 KB | 48.8 KB |
| `home/financial-tools.webp` | 1000×800 | 116.4 KB | 46.7 KB |
| `home/consultation.webp` | 1600×600 | 283.4 KB | 59.6 KB |
| `home/faq-support.webp` | 900×720 | 311.1 KB | 52.5 KB |
| `services/audit-assurance/card.webp` | 800×450 | 75.2 KB | 12.7 KB |
| `services/taxation-advisory/card.webp` | 800×450 | 77.0 KB | 15.1 KB |
| `services/financial-advisory/card.webp` | 800×450 | 100.3 KB | 20.3 KB |
| `services/virtual-cfo/card.webp` | 800×450 | 138.8 KB | 40.7 KB |
| `services/msme-funding/card.webp` | 800×450 | 161.9 KB | 57.0 KB |
| `services/startup-advisory/card.webp` | 800×450 | 151.6 KB | 47.7 KB |
| `industries/education.webp` | 640×480 | 80.1 KB | 27.7 KB |
| `about/office-hero.webp` | 1600×900 | 266.6 KB | 97.9 KB |
| `about/auth-panel.webp` | 1000×1200 | 154.1 KB | 39.0 KB |
| `articles/editorial-hero.webp` | 1600×720 | 161.7 KB | 38.0 KB |
| `contact/consultation-hero.webp` | 1600×720 | 575.9 KB | 148.5 KB |
| `calculator/gst-hero.webp` | 1600×720 | 242.0 KB | 66.8 KB |
| `fallback/article-default.webp` | 800×450 | 99.6 KB | 22.5 KB |

*(All remaining service banners/overviews and industry thumbnails are recorded in `scripts/image-manifest.json`.)*
