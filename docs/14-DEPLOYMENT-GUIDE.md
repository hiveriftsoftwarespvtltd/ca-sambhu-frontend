# 14 — Deployment Guide (CloudPanel / Nginx)

## Build
```bash
npm ci
npm run lint
npm test
npm run build
```

Deploy the contents of `dist/` to the site's document root (prefer separate release directories with a symlink swap for instant rollback).

## Environment Variables
For same-origin reverse proxy (recommended):
```env
VITE_API_BASE_URL=/shambhu_api
VITE_SITE_URL=https://shambhukumar.co.in
```
Changing any `VITE_*` variable requires running `npm run build` again.

## Nginx Location Rules
```nginx
location /shambhu_api/ {
    proxy_pass http://127.0.0.1:7006/shambhu_api/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}

location /uploads/ {
    proxy_pass http://127.0.0.1:7006/uploads/;
}

location ^~ /assets/ {
    try_files $uri =404;
    expires 1y;
    add_header Cache-Control "public, immutable";
}

location / {
    try_files $uri $uri/ /index.html;
}
```
