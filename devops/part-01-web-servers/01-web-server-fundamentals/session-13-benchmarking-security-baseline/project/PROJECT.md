# پروژهٔ جلسهٔ ۱۳ — Benchmark Report

یک گزارش benchmark واقعی بنویسید:
1. nginx default vs hardened (این لاب) — RPS/latency مقایسه
2. یک backend کند (sleep) پشت nginx — تفاوت را ببینید
3. security baseline checklist کامل برای nginx

خروجی: `REPORT.md` با جدول اعداد واقعی + تحلیل.

## راه‌حل

از `src/lab/` استفاده کنید؛ برای backend کند یک `sleep` endpoint به nginx اضافه کنید (مثلاً `location /slow { return 200; }` با `auth_request` به یک sleep container — یا ساده‌تر، `proxy_pass` به python http.server با sleep).
