# جلسهٔ ۲۵ — Nginx: Static Site و Reverse Proxy

## اهداف یادگیری
- nginx architecture: master/worker processes
- server blocks، location matching
- reverse proxy با upstream و headers
- static file serving + caching basics

## پیش‌نیازها
- جلسهٔ ۲۴ (firewall — port 80/443 باید باز باشد)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا nginx؟

- static files را سریع serve می‌کند
- reverse proxy برای backend apps
- SSL termination، load balancing، caching
- lightweight و battle-tested

## مبحث ۲ — architecture

```
master process (root) → worker processes (www-data) → handle connections
events: epoll (Linux), kqueue (BSD)
```\n
```bash
nginx -t                    # config test
nginx -s reload             # graceful reload
nginx -s stop
systemctl status nginx
```

## مبحث ۳ — server block و location

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/site;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    location /api/ {
        proxy_pass http://backend/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

**location matching order:** `=` exact > `^~` prefix > `~`/`~*` regex > prefix.

## مبحث ۴ — proxy headers (مهم!)

Backend باید بداند request اصلی از کجا آمده:

```nginx
proxy_set_header Host $host;                          # backend hostname
proxy_set_header X-Real-IP $remote_addr;              # client IP
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;  # chain
proxy_set_header X-Forwarded-Proto $scheme;           # http/https
proxy_http_version 1.1;
proxy_set_header Connection "";                       # keepalive
```

بدون این‌ها backend همه را از `127.0.0.1` و HTTP می‌بیند.

## مبحث ۵ — upstream و keepalive

```nginx
upstream api_backend {
    server 127.0.0.1:8000;
    server 127.0.0.1:8001;
    keepalive 32;
}
location /api/ {
    proxy_pass http://api_backend/;
}
```

## مبحث ۶ — static caching

```nginx
location ~* \.(js|css|png|jpg|woff2?)$ {
    expires 30d;
    add_header Cache-Control "public, immutable";
    access_log off;
}
```

`src/site/` — HTML sample برای lab.

## کد
- `src/nginx-lab.conf` — complete config
- `src/nginx_lint.py` + tests — static lint (۳ تست پاس)
- `src/site/` — static files برای serve

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| `nginx -t` fail | syntax error | line number در error message |
| 502 Bad Gateway | backend down یا wrong port | `curl localhost:8000` تست |
| backend sees nginx IP | Host/X-Forwarded-For headers نیست | proxy_set_header اضافه کنید |
| directory listing | autoindex on یا no index | index file یا deny |
| reload connection drop | `nginx -s stop` به‌جای reload | `systemctl reload nginx` |
| config در sites-enabled نیست | symlink نشد | `ln -s sites-available/x sites-enabled/` |
| 404 برای SPA | try_files fallback نیست | `try_files $uri /index.html` برای SPA |

## بهترین Practices
- `nginx -t` قبل از هر reload
- version-controlled configs در `/etc/nginx/sites-available`
- `server_tokens off` برای hide version
- security headers در nginx یا app (session-158)
- upstream keepalive برای backend connections
- `client_max_body_size` برای uploads

## جمع‌بندی

Nginx static + reverse proxy را پوشش دادید — basic web serving.

**جلسهٔ بعدی:** session-26 — Nginx advanced: LB، caching، gzip، rate limit

## لینک‌های مرتبط
- `Docker/` — nginx در container
