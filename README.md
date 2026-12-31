# Shambhu Kumar & Co. — Frontend

React 19 + Vite + Tailwind CSS v4 frontend integrated with the existing NestJS backend (`/shambhu_api`).

## Local Development

```bash
npm install
npm run dev
```

Vite proxies `/shambhu_api` and `/uploads` to `http://localhost:7006` (matching `backend/.env`).

## Scripts

- `npm run dev` — Start dev server on `http://localhost:5173`
- `npm run build` — Production build to `dist/`
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint
- `npm test` — Run Vitest unit tests

## Documentation

See [`docs/`](./docs) for API contract, architecture, routing plan, content mapping, deployment guide, and production readiness report.
