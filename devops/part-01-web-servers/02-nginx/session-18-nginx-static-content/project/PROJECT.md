# پروژهٔ جلسهٔ ۱۸ — Static Site Server

یک nginx بسازید که:
- `/` → index.html
- `/assets/` → alias به پوشهٔ assets با expires طولانی
- `/api/` → return 404 (فعلاً پیاده نشده)
- `/old/*` → 301 به `/new/*`
- SPA fallback برای `/app/*`

با curl همه را verify کنید.

## راه‌حل

از `src/lab/nginx.conf` به‌عنوان پایه استفاده کنید و locationهای لازم را اضافه کنید.
