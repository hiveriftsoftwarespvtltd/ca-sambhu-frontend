# 01 — Responsive Audit

## Critical Issues Found & Addressed
| # | Area | Root Cause | Fix |
| :--- | :--- | :--- | :--- |
| 1 | `AdminLayout.jsx` | Used `min-h-screen` so the entire document scrolled together with the sidebar | Converted to `h-dvh min-h-0 overflow-hidden` app shell with stationary sidebar/header and independently scrollable `#admin-main-content` |
| 2 | `AdminLayout.jsx` | No admin route scroll restoration targeting main container | Added `useEffect` resetting `#admin-main-content.scrollTop = 0` on pathname change |
| 3 | `AdminLayout.jsx` | Mobile drawer lacked `Escape` key handler and `aria-modal="true"` dialog semantics | Added accessible off-canvas drawer with backdrop, `Escape` close, and scroll lock on `#admin-main-content` |
| 4 | `AdminFaqsPage`, `AdminCompliancePage`, `AdminDownloadsPage` | Used stacked card lists instead of structured data tables | Migrated all five management modules to the reusable semantic `DataTable` component |
| 5 | `AdminArticlesPage`, `AdminConsultationsPage` | Lacked reusable sorting, pagination, page-size selector, and `aria-sort` semantics | Upgraded to `DataTable` with search, sorting, pagination, `overflow-x-auto` table region, and loading/error/empty states |
| 6 | Admin Mobile Inputs | Inputs using `text-sm` (`14px`) can trigger iOS auto-zoom on focus | Upgraded key form inputs/selects to `text-base sm:text-sm` where appropriate |
