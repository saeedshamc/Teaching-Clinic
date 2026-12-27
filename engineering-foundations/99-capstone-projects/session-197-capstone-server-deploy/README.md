# جلسهٔ ۱۹۷ — Capstone: سرور و استقرار

## اهداف یادگیری
- تولید Docker Compose production-ready
- پیکربندی Nginx برای production (SSL, rate limiting, security headers)
- اسکریپت‌های deploy خودکار (rolling update)
- Backup و SSL renewal automation
- systemd services برای Docker Compose
- Monitoring با Prometheus

## پیش‌نیازها
- جلسهٔ ۱۹۵ (معماری) + جلسات Linux/Deployment (فازهای ۱–۲)

## مدت پیشنهادی
۲ ساعت

## تئوری

### Docker Compose Production

تفاوت‌های compose production با development:
- `deploy.replicas` — چند instance
- `resources.limits` — محدودیت CPU/RAM
- `restart: unless-stopped` — auto-restart
- `healthcheck` — health monitoring
- `networks` — جداسازی شبکه
- Image از registry (نه build)

### Nginx Production Config

نکات کلیدی:
- `worker_processes auto` — استفاده از همهٔ CPUها
- `least_conn` — load balancing هوشمند
- Rate limiting zones برای API و login
- Security headers کامل (CSP, HSTS, X-Frame-Options)
- WebSocket support برای realtime API
- Static asset caching با `expires 1y`

### Deployment Strategy: Rolling Update

```
1. Pull images جدید
2. Run migrations
3. Scale up instance جدید (api=2)
4. Health check
5. Scale down instance قدیمی (api=1)
6. Restart بقیهٔ سرویس‌ها
```

### Backup Strategy

- PostgreSQL: `pg_dump` + gzip
- MongoDB: `mongodump` + gzip
- Redis: RDB snapshot
-Retention: 30 روز
- Compress به tar.gz

### SSL Renewal

Certbot در Docker container:
- `certbot renew` — تمدید خودکار
- Copy به nginx volume
- `nginx -s reload` — بدون downtime

## walkthrough کد

`deploy.py` شامل:
- `DockerComposeGenerator` — تولید compose production
- `NginxConfigGenerator` — تولید nginx.conf کامل
- `DeploymentScripts` — deploy, backup, SSL renewal scripts
- `SystemdServiceGenerator` — systemd units
- `MonitoringConfig` — Prometheus config

## «چه چیزی خراب می‌شود»

- فراموش کردن `healthcheck` → سرویس unhealthy بدون detection
- Migration قبل از deploy → downtime یا data loss
- Nginx بدون `proxy_set_header X-Forwarded-For` → IP واقعی client گم می‌شود
- Backup بدون test restore → backup خراب
- SSL cert منقضی → سایت down
- Rate limit خیلی سخت → کاربران legit بلاک می‌شوند

## بهترین Practices و Checklist

- [ ] همهٔ سرویس‌ها `healthcheck` و `restart` دارند
- [ ] Environment variables از `.env` فایل خوانده می‌شوند
- [ ] Secrets در Docker secrets یا Vault (نه در env)
- [ ] Database migrations قبل از app deploy اجرا می‌شوند
- [ ] Backup dayانه + restore test monthly
- [ ] SSL auto-renewal تنظیم شده
- [ ] Monitoring + alerting برای همهٔ سرویس‌ها
- [ ] Log rotation برای nginx و app logs

## خلاصه

این جلسه پیکربندی کامل production deployment را ایجاد کرد: Docker Compose با health checks، Nginx با SSL و security headers، deployment scripts با rolling update، backup automation، و monitoring.

**جلسهٔ بعدی:** capstone-cicd — pipeline کامل CI/CD
