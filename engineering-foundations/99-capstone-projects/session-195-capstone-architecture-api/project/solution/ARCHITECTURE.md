# راه‌حل پروژهٔ جلسهٔ ۱۹۵

## Architecture Diagram (Mermaid)

```mermaid
graph TD
    Nginx[Nginx\nTLS + Reverse Proxy]
    FE[NextJS-FE\nNext.js 14]
    API[Django-API\nDjango REST Framework]
    RT[Node-API\nNext.js API Routes]
    PG[PostgreSQL 16]
    MG[MongoDB 7]
    RD[Redis 7]

    Nginx -->|HTTPS| FE
    Nginx -->|HTTPS| API
    Nginx -->|HTTPS| RT
    FE -->|HTTP| API
    FE -->|HTTP| RT
    API -->|TCP| PG
    API -->|TCP| RD
    API -->|TCP| MG
    RT -->|TCP| RD
    RT -->|TCP| MG
```

## نکات کلیدی

- **Frontend** به دو API وصل می‌شود: Django برای CRUD، Node برای realtime notifications
- **PostgreSQL** برای داده‌های transactional (بیماران، نوبت‌ها، پرونده‌های پزشکی)
- **MongoDB** برای audit logs و analytics events (write-heavy)
- **Redis** برای sessions، caching، rate limiting، و pub/sub notifications
- **Nginx** همهٔ ترافیک را terminate می‌کند و بر اساس path مسیریابی می‌کند:
  - `/` → frontend
  - `/api/v1/` → Django API
  - `/realtime/` → Node API (با WebSocket upgrade headers)

## OpenAPI

فایل `openapi.yaml` در `project/solution/` شامل حداقل ۱۵ endpoint است که با `openapi-spec-validator` قابل validate است.
