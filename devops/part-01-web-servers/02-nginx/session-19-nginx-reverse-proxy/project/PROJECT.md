# پروژهٔ جلسهٔ ۱۹ — Header Inspector Proxy

یک nginx proxy بسازید که:
- `/inspect/` → backend که همهٔ headers را برمی‌گرداند
- `/slow/` → backend با sleep + `proxy_read_timeout` سفارشی
- `/api/` → upstream با ۲ backend

با curl بررسی کنید headers دقیقاً چه می‌رسد.

## راه‌حل

از `src/lab/` فعلی استفاده کنید — `backend-echo.conf` همان کار را می‌کند.
