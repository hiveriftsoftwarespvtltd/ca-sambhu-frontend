# 05 — Implementation Plan

1. **Phase 1 (Done)**: Analyze backend source, verify API contracts, download logo, document discrepancies and missing DOCX files.
2. **Phase 2**: Scaffold Vite + React + Tailwind v4 project, configure design tokens, fonts (Plus Jakarta Sans & Inter), Axios client, response adapters, TanStack Query, AuthContext, guards, and persistent layouts.
3. **Phase 3**: Build reusable UI component system (`Container`, `Section`, `SectionHeading`, `Button`, `Breadcrumb`, `FAQAccordion`, `Header`, `Footer`, `ScrollManager`, `RouteTransition`, `SEO`, `ErrorBoundary`).
4. **Phase 4**: Implement public pages: Home (12 sections), About, Services Listing, Service Detail (6 services with sticky TOC), Industries, Contact, Consultation (real `POST /consultations`), Legal drafts.
5. **Phase 5**: Implement GST Calculator (decimal-safe arithmetic, exclusive/inclusive, intra/inter-state, copy/print, validation, educational guide, disclaimer) and Blog (`GET /articles`, debounced search, URL query filters, detail page).
6. **Phase 6**: Implement Authentication (`POST /auth/login`, `GET /auth/me`) and Admin Dashboard (overview metrics, Articles CRUD, Consultations management, FAQs CRUD, Compliance CRUD, Downloads CRUD, Profile).
7. **Phase 7**: Write Vitest unit tests (GST calculator & API adapters), run `npm run lint`, `npm test`, and `npm run build`.
8. **Phase 8**: Deliver final documentation and readiness report.
