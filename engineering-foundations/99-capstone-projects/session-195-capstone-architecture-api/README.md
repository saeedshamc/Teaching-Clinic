# جلسهٔ ۱۹۵ — Capstone: معماری و طراحی API

## اهداف یادگیری
- طراحی معماری سیستم full-stack برای کلینیک (Next.js + Django REST + Node API)
- مدل‌سازی سرویس‌ها، دیتابیس‌ها و لایه‌های کش
- طراحی REST API با OpenAPI specification
- طراحی schema دیتابیس (PostgreSQL + MongoDB + Redis)

## پیش‌نیازها
- جلسات فازهای ۴–۱۱ (API، NoSQL، Security، SEO)

## مدت پیشنهادی
۲ ساعت

## تئوری

### معماری سیستم

سیستم capstone شامل:

| سرویس | تکنولوژی | نقش |
|---|---|---|
| Frontend | Next.js 14 | رابط کاربری بیمار و پزشک |
| Django API | Django REST Framework | API اصلی (بیماران، نوبت‌ها، پرونده‌ها) |
| Node API | Next.js API Routes | اعلان‌های realtime و SSE |
| PostgreSQL | PostgreSQL 16 | دیتابیس اصلی (relational) |
| MongoDB | MongoDB 7 | لاگ‌ها و analytics |
| Redis | Redis 7 | کش، سشن، rate limiting |
| Nginx | Nginx | Reverse proxy + TLS |

### تصمیمات معماری

- **چرا PostgreSQL؟** داده‌های relational (بیماران، نوبت‌ها، پزشکان) نیاز به JOIN و transaction دارند.
- **چرا MongoDB؟** لاگ‌ها و analytics write-heavy هستند و schema انعطاف‌پذیر می‌خواهند.
- **چرا Redis؟** کش session، rate limiting، و pub/sub برای realtime notifications.
- **چرا دو API؟** Django برای CRUD اصلی، Node برای realtime (SSE/WebSocket) که Next.js بهتر پشتیبانی می‌کند.

### طراحی API

API از REST principles پیروی می‌کند:
- `/api/v1/patients` — مدیریت بیماران
- `/api/v1/appointments` — مدیریت نوبت‌ها
- `/api/v1/auth/*` — احراز هویت JWT
- `/api/v1/notifications` — اعلان‌ها (Node API)

### دیتابیس Schema

- **PostgreSQL**: users, patients, doctors, appointments, medical_records
- **MongoDB**: audit_logs, notifications, analytics_events
- **Redis**: session:{user_id}, cache:patient:{id}, rate_limit:{ip}

## walkthrough کد

`architecture.py` شامل:
- `ArchitectureDiagram` — تولید نمودار Mermaid و JSON
- `APIDesigner` — طراحی endpointها و OpenAPI spec
- `DatabaseSchema` — schema برای PostgreSQL و MongoDB
- `RedisDesign` — کلیدها و TTLها
- `DeploymentConfig` — Nginx config و Dockerfile generator

## «چه چیزی خراب می‌شود»

- فراموش کردن `depends_on` در compose → سرویس‌ها قبل از آماده شدن DB بالا می‌آیند
- CORS misconfiguration → frontend نمی‌تواند به API وصل شود
- JWT secret در repo → هر کسی می‌تواند توکن جعل کند
- Redis بدون persistence → کش با ری‌استارت از بین می‌رود
- MongoDB بدون index → کوئری‌های analytics کند می‌شوند

## بهترین Practices و Checklist

- [ ] همهٔ سرویس‌ها health check دارند
- [ ] Environment variables برای secrets
- [ ] SSL/TLS برای همهٔ communicationها
- [ ] Rate limiting روی API endpoints
- [ ] Database backups تنظیم شده
- [ ] Monitoring (Prometheus/Grafana)

## خلاصه

این جلسه معماری کامل سیستم capstone را طراحی کرد: ۷ سرویس، ۳ دیتابیس، REST API با OpenAPI، و Docker Compose برای orchestration.

**جلسهٔ بعدی:** capstone-data-cache — پیاده‌سازی لایهٔ داده و کش
