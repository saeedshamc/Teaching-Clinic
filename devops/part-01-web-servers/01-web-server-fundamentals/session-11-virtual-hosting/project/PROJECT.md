# پروژهٔ جلسهٔ ۱۱ — Multi-Tenant nginx

یک nginx با ۵ vhost بسازید:
- `blog.test`, `shop.test`, `api.test` — هر کدام content متفاوت
- `*.tenant.test` — wildcard برای tenantها
- default → 444
- تست همه با `--resolve`

## راه‌حل

۵ server block در یک `nginx.conf` — دقیقاً مانند `src/lab/nginx.conf` ولی با server_nameهای بیشتر.
