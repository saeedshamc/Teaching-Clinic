# پروژهٔ جلسهٔ ۱۹۷ — Production Deployment

## شرح

برای سیستم capstone (جلسهٔ ۱۹۵) یک deployment کامل بسازید:

### الزامات
1. `docker-compose.prod.yml` — production-ready با health checks و resource limits
2. `nginx/nginx.conf` — SSL, rate limiting, security headers
3. `scripts/deploy.sh` — deployment script با health check
4. `scripts/backup.sh` — backup script برای PostgreSQL + MongoDB + Redis
5. `scripts/ssl-renew.sh` — SSL renewal script
6. `monitoring/prometheus.yml` — Prometheus config

### خروجی
- همهٔ فایل‌ها در `project/solution/` قرار گیرند
- `docker compose config` معتبر باشد
- Nginx config با `nginx -t` قابل validate باشد (در صورت دسترسی)

## راهنمایی

- از `deploy.py` به عنوان generator استفاده کنید
- Secrets را در `.env.example` قرار دهید (نه در compose)
- Rate limiting را روی login endpoint سخت‌تر کنید
