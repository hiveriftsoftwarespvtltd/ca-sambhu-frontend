# 03 — Frontend Architecture

## Tech Stack

- **React 19** + **Vite** (JavaScript / JSX)
- **Tailwind CSS v4** (`@tailwindcss/vite`) with design tokens in `src/styles/globals.css`
- **React Router v7** with nested layouts, lazy-loaded routes, and scroll management
- **Axios** centralized HTTP client with request/response interceptors and error normalization
- **TanStack React Query v5** for server-state caching, deduplication, and invalidation
- **Motion for React (`motion`)** for lightweight route transitions and subtle scroll reveals
- **React Hook Form + Zod** for accessible schema-based form validation
- **Lucide React** for crisp UI iconography
- **Sonner** for non-intrusive toast notifications
- **Vitest + React Testing Library** for unit/component tests

## Separation of Concerns

```text
src/
├── app/          # App root, router, providers, QueryClient
├── api/          # Axios instance, error normalizer, response adapters
├── config/       # Env config, endpoints, brand config, navigation, GST config
├── content/      # Structured service content (pending backend Services API / DOCX files)
├── context/      # AuthContext (in-memory JWT + sessionStorage option note)
├── guards/       # ProtectedRoute, AdminRoute, GuestRoute
├── layouts/      # PublicLayout, AuthLayout, AdminLayout
├── components/   # Reusable UI primitives (layout, navigation, forms, feedback, seo, animation)
├── features/     # Feature-scoped API services, React Query hooks, and components
├── pages/        # Route-level page components (public, auth, account, admin, errors)
├── styles/       # Design tokens, typography, animations
└── tests/        # Vitest unit tests
```

## Authentication Storage Policy

The backend returns bearer JWT tokens via `POST /shambhu_api/auth/login` and does not set HttpOnly cookies or provide a refresh-token endpoint.

- Tokens are held in memory inside `AuthContext` with optional `sessionStorage` sync so refreshes within the same browser tab keep the admin session alive without persisting indefinitely in `localStorage`.
- Password values are never stored or logged.
- `Logout` clears the token, user state, and the entire TanStack Query cache.
