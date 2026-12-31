# 13 — Production Readiness Report

## Implemented Features
- **Public website**: Home (all 12 sections), About, Services Listing, 6 Service Detail pages (sticky TOC + `IntersectionObserver`), Industries, Contact, Consultation (real `POST /shambhu_api/consultations`), Privacy Policy, Terms & Conditions, Disclaimer, 404, 403.
- **Financial Tools**: Interactive GST Calculator (`/tools/gst-calculator`) with exclusive/inclusive modes, presets + custom rate, intra-state (CGST + SGST/UTGST) & inter-state (IGST), paise-reconciled rounding, copy summary, print, disclaimer, and educational guide.
- **Insights & Blog**: `/blog` with URL-persisted category filter and debounced search; `/blog/:slug` with DOMPurify-sanitized HTML/markdown rendering.
- **Authentication**: `/login` (`POST /shambhu_api/auth/login`), `/register` (documents missing backend endpoint), session restoration via `GET /shambhu_api/auth/me`, protected/admin/guest route guards.
- **Admin Dashboard**: Live overview counts, Articles CRUD, Consultation status management & deletion, FAQs CRUD, Compliance Calendar CRUD, Downloads CRUD, and Profile view.
- **Accessibility & UX**: Skip-to-content link, persistent Header/Footer shell, mobile navigation drawer, Motion route transitions with `reducedMotion="user"`, `ScrollManager`, error boundaries, loading skeletons, and `SEO` metadata helper.

## Critical Items Requiring Action Before Production Launch
1. **Replace Logo**: `src/assets/images/brand/logo.jpeg` was downloaded from the supplied reference URL (`cashobhitjain.com`). Replace with the official **Shambhu Kumar & Co.** logo.
2. **Supply Master DOCX Files**: The six named `.docx` master content files were not present in the workspace. Replace structured content in `src/content/services/servicesData.js` once provided.
3. **Verify Contact Details & Legal Drafts**: Add verified office phone, address, social links in `src/config/brand.config.js`, and approve the draft Privacy Policy, Terms, and Disclaimer pages.
4. **Backend Security Fixes (Outside Frontend Scope)**:
   - Protect `GET /consultations/admin/all`, `GET/PATCH/DELETE /consultations/:id`, `POST /upload`, and `POST /*/seed` with JWT + `@Roles("admin")`.
   - Remove hardcoded SMTP/JWT/admin defaults from backend source and `.env.example`.
   - Escape user input in `ConsultationsService` HTML email templates.
   - Fix `JwtStrategy.validate` compatibility with the env-admin fallback.
5. **SPA SEO Limitation**: React/Vite is client-rendered; consider static prerendering for public routes if search crawlers require pre-rendered HTML for dynamic `/blog/:slug` pages.
