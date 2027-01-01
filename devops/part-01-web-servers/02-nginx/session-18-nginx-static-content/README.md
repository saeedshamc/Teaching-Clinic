# جلسهٔ ۱۸ — Static Content در Nginx: root، alias، try_files، return، rewrite

## اهداف

- `root` vs `alias` — تفاوت حیاتی.
- `index` و directory request.
- `try_files` برای SPA fallback و security.
- `return` برای redirect/error سریع.
- `rewrite` vs `return` vs `try_files`.
- `sendfile`، `expires`، `etag`.

## پیش‌نیاز

جلسهٔ ۱۷

## مدت

۲ ساعت

## تئوری

### root vs alias

```nginx
location /static/ {
    root /var/www;        # /static/app.css → /var/www/static/app.css
}
location /assets/ {
    alias /var/www/files/; # /assets/app.css → /var/www/files/app.css
}
```

`root` مسیر کامل را append می‌کند؛ `alias` جایگزین می‌کند. `alias` با trailing slash مهم است.

### try_files

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

ترتیب: file → directory (index) → fallback. برای SPA: fallback به index.html.

### return

```nginx
location /old { return 301 /new; }
location /health { return 200 "ok\n"; }
location /forbidden { return 403; }
```

سریع‌ترین redirect — بدون regex، بدون file check.

### rewrite

```nginx
rewrite ^/old/(.*)$ /new/$1 permanent;
rewrite ^/users/(\d+)$ /user.php?id=$1 last;
```

`permanent` = 301، `redirect` = 302، `last` = internal restart، `break` = stop.

### sendfile/expires/etag

- `sendfile on` — kernel-level file transfer، zero-copy.
- `expires 1h` — Cache-Control + Expires.
- `etag` — default on، برای conditional requests.

## لاب

`src/lab/` — ساختار:
```
html/
  index.html
  about.html
  static/style.css
  files/doc.txt
```

کانفیگ با root/alias/try_files/return/rewrite — تست همه.

```bash
cd src/lab && docker compose up -d && ./test.sh
```

## چه چیزهایی اشتباه پیش می‌رود

- ❌ `alias` بدون trailing slash → path اشتباه.
- ❌ `try_files $uri $uri/` بدون `=404` یا fallback → directory listing.
- ❌ `return 301` برای URL موقت → SEO مشکل.
- ❌ `rewrite ... last` loop بی‌نهایت.
- ❌ فراموش `index index.html` → 403 Forbidden.

## Production checklist

- [ ] `sendfile on`
- [ ] `expires` برای static assets
- [ ] `try_files` با fallback مشخص
- [ ] `autoindex off`
- [ ] security headers

## جمع‌بندی

- `root` = append، `alias` = replace.
- `try_files` = chain of fallbacks.
- `return` = سریع‌ترین redirect.
- `rewrite` = قدرتمند ولی خطرناک (loop).

## جلسهٔ بعد

جلسهٔ ۱۹ — Reverse Proxy.

## لینک‌ها

- جلسهٔ ۱۷ — server-location-matching
- جلسهٔ ۱۹ — nginx-reverse-proxy
- جلسهٔ ۹ — proxies-and-load-balancing
