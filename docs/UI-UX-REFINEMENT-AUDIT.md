# UI/UX Refinement Audit

## Scope
Audit of the existing React 19 + Vite + Tailwind v4 frontend (`e:\office project\ca_sambhu\frontend`) preserving all `/shambhu_api` backend integrations, auth, admin CRUD, GST calculator logic, and the `cashobhitjain.com`-aligned theme (`#0E2A5E`, `#071A3E`, `#F4761C`, `#E0650E`, `#F0F5FC`, `#F8FBFF`, `DM Sans`, `Lato`, `1500px` container).

## Real Findings & Planned Refinements

| # | Area | Finding | Planned Fix |
| :--- | :--- | :--- | :--- |
| 1 | `HomePage` — Why Choose Us | 6 small repetitive white boxes feel cramped and template-like | Editorial layout with subtle bottom dividers, numbered/icon accents, spacious rhythm |
| 2 | `HomePage` — Advisory Process | 6 disconnected boxes instead of a connected timeline | Connected vertical timeline beside strategy image with clean step connectors |
| 3 | `HomePage` — Industries | Showing all 12 cards makes homepage overly dense | Show 8 featured industries with **Explore All Industries** CTA (all 12 remain on `/industries`) |
| 4 | `HomePage` — Financial Tools | Static photo-only spotlight card | Interactive mini GST calculator preview reusing `calculateGst()` directly |
| 5 | `HomePage` — Insights Error State | Full red panel feels alarming on public homepage | Compact, calm neutral/amber retry state preserving real error diagnostics in dev |
| 6 | `HomePage` — Hero Copy | Headline could be tighter and more authoritative | Refined copy: *Financial Clarity. Strategic Direction. Sustainable Growth.* |
| 7 | `Header` — Services Mega Menu | Text-only 2-column dropdown | Rich mega menu with service icons, descriptions, advisory preview panel, and CTA |
| 8 | Images — Mismatches | `industries/information-technology.webp` (motherboard), `home/about-firm.webp` (handshake), `home/faq-support.webp` (portrait) | Replace with real tech team, corporate consultation, and advisory discussion photos |
| 9 | `ServiceDetailPage` | Too many repetitive white bordered cards | Editorial rhythm: subtle tinted bands, ruled offerings list, connected process timeline |
| 10 | Motion Config | Hardcoded durations/easings inside `MotionPrimitives.jsx` | Centralize in `src/config/motion.config.js` with `cubic-bezier(0.22, 1, 0.36, 1)` |
| 11 | ESLint Warning | `motion` unused lint warning in `MotionPrimitives.jsx` | Resolve cleanly |
