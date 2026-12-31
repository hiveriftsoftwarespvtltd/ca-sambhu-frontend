# 04 — Routing Plan

## Public Routes (`PublicLayout`)
- `/` — Homepage
- `/about` — About the Firm
- `/services` — Core Services Listing
- `/services/:slug` — Dynamic Service Detail Page (6 practice areas)
- `/industries` — Industries We Serve
- `/blog` — Articles & Insights Listing (search + category filter in URL query params)
- `/articles` — Redirects to `/blog`
- `/blog/:slug` — Article Detail Page
- `/tools` — Financial Tools Overview
- `/tools/gst-calculator` — GST Calculator
- `/contact` — Contact & Enquiry Form
- `/consultation` — Consultation Booking Form (`POST /shambhu_api/consultations`, supports `?service=`)
- `/privacy-policy` — Privacy Policy (draft marked for approval)
- `/terms-and-conditions` — Terms & Conditions (draft marked for approval)
- `/disclaimer` — Professional Disclaimer (draft marked for approval)

## Authentication Routes (`AuthLayout` / `GuestRoute`)
- `/login` — Admin Sign In (`POST /shambhu_api/auth/login`)
- `/register` — Informational page explaining that public self-registration is disabled because the backend does not expose `/auth/register`

## Protected Account Route (`ProtectedRoute`)
- `/account/profile` — Authenticated User Profile (`GET /shambhu_api/auth/me`)

## Admin Routes (`AdminRoute` + `AdminLayout`)
- `/admin` — Dashboard Overview (real counts from backend APIs)
- `/admin/articles` — Articles Listing & CRUD
- `/admin/articles/create` — Create Article
- `/admin/articles/:id/edit` — Edit Article
- `/admin/consultations` — Consultation Enquiries Management (status filter & `PATCH` status)
- `/admin/enquiries` — Alias redirect to `/admin/consultations`
- `/admin/faqs` — FAQs Management (backend supports full CRUD)
- `/admin/compliance` — Compliance Calendar Management (backend supports full CRUD)
- `/admin/downloads` — Downloadable Resources Management (backend supports full CRUD)
- `/admin/profile` — Admin Profile

## Error Routes
- `/403` — Forbidden
- `/404` and `*` — Not Found
