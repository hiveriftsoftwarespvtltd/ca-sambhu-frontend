# 09 — Google Search Console & Analytics Setup

## 1. Google Search Console
1. Add property `https://shambhukumar.co.in` (Domain or URL-prefix property).
2. Verify ownership via DNS TXT record (recommended) or HTML meta tag added to `index.html`.
3. Submit sitemap: `https://shambhukumar.co.in/sitemap.xml`.
4. Run URL Inspection on `/`, `/services`, `/services/taxation-advisory`, and `/blog`.

## 2. Keeping Sitemap Fresh
Run before each production build:
```bash
VITE_API_URL=https://api.shambhukumar.co.in/shambhu_api npm run sitemap:generate
npm run build
npm run seo:validate
```

## 3. Recommended Nginx Headers
```nginx
location = /robots.txt {
    default_type text/plain;
    add_header Cache-Control "public, max-age=3600";
}
location = /sitemap.xml {
    default_type application/xml;
    add_header Cache-Control "public, max-age=3600";
}
```
*(No tracking IDs or verification codes were fabricated in source code — add verified IDs via environment variables when ready.)*
