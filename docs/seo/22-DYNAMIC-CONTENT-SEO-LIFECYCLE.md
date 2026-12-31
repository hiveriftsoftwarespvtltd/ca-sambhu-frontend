# 22 — Dynamic Content SEO Lifecycle

## Current Behavior
- Running `npm run build:prod` fetches active articles from the backend (`VITE_API_URL`), regenerates `public/sitemap.xml`, builds Vite bundles, generates `dist/<route>/index.html` + `dist/404.html`, and validates all sitemap URLs.
- New/updated/deleted articles require running `npm run build:prod` (or triggering it via cron/webhook) to update `sitemap.xml` and `dist/blog/<slug>/index.html`.

## Recommended CloudPanel Automation
Add a lightweight cron job or authenticated webhook runner (outside public web root) to rebuild atomically into a release directory whenever articles change:
```bash
# Example nightly or on-demand rebuild
cd /home/<site-user>/frontend && VITE_API_URL=https://api.shambhukumar.co.in/shambhu_api npm run build:prod
```
Only swap the active `dist` symlink when `build:prod` exits `0` so an API failure never replaces a valid sitemap or build.
