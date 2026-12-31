# 23 — Nginx HTTP Status & Soft-404 Prevention

## Recommended CloudPanel Nginx Configuration
Use strict `=404` for public routes with `dist/404.html` generated during `npm run build`, and explicitly route SPA-only auth/admin paths to `/index.html`:

```nginx
error_page 404 /404.html;

location = /404.html {
    internal;
}

# Backend API & uploads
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

# Immutable hashed assets
location ^~ /assets/ {
    try_files $uri =404;
    expires 1y;
    add_header Cache-Control "public, immutable";
}

# SEO files
location = /robots.txt {
    default_type text/plain;
    add_header Cache-Control "public, max-age=3600";
}

location = /sitemap.xml {
    default_type application/xml;
    add_header Cache-Control "public, max-age=3600";
}

# Client-side auth & admin SPA routes
location ~ ^/(admin|account|login|register)(/.*)?$ {
    try_files /index.html =404;
}

# Prerendered public routes return HTTP 200; unknown URLs return TRUE HTTP 404
location / {
    try_files $uri $uri/index.html =404;
}
```
*(Do not apply to the live server without explicit approval and a backup of the current vhost config.)*
