# پروژهٔ جلسهٔ ۱۹۵ — طراحی معماری کامل

## شرح

یک سیستم مدیریت کلینیک طراحی کنید که شامل:
- Frontend: Next.js (بیماران و پزشکان)
- API اصلی: Django REST Framework
- API realtime: Node.js (SSE برای notifications)
- دیتابیس: PostgreSQL (relational) + MongoDB (logs/analytics) + Redis (cache)
- Deploy: Docker Compose + Nginx + TLS

## خروجی مورد انتظار

1. **Architecture Diagram** — Mermaid diagram با همهٔ سرویس‌ها و connectionها
2. **API Specification** — OpenAPI 3.0 spec با حداقل ۱۵ endpoint
3. **Database Schema** — DDL برای PostgreSQL و collection definitions برای MongoDB
4. **Docker Compose** — فایل compose کامل با health checks
5. **Nginx Config** — reverse proxy با SSL و security headers

## راهنمایی

- از `architecture.py` به عنوان starting point استفاده کنید
- حداقل ۵ جدول در PostgreSQL و ۳ collection در MongoDB تعریف کنید
- rate limiting را در Nginx config در نظر بگیرید
- یک monitoring stack (Prometheus + Grafana) اضافه کنید

## معیار موفقیت

- `docker compose config` معتبر باشد
- OpenAPI spec با `openapi-spec-validator` validate شود
- همهٔ سرویس‌ها `healthcheck` داشته باشند
- هیچ secret واقعی در فایل‌ها نباشد
