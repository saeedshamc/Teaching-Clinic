# پروژهٔ جلسهٔ ۱۶ — Config Refactor

یک nginx.conf بزرگ و به‌هم‌ریخته بگیرید و آن را به فایل‌های modular تبدیل کنید:
- `nginx.conf` → main + events + http include
- `conf.d/00-base.conf` → http-level directives
- `conf.d/10-site-a.conf`, `conf.d/20-site-b.conf`
- هر فایل `nginx -t` pass کند

## راه‌حل

کانفیگ `src/lab/nginx.conf` را به سه فایل تقسیم کنید و با `include` به هم وصل کنید.
