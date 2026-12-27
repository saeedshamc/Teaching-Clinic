# تمرین‌ها — جلسهٔ ۱۹۷

## آسان

1. برای `realtime` service یک `deploy.replicas: 2` اضافه کنید و دلیلش را توضیح دهید.
2. `backup.sh` را طوری گسترش دهید که backup را به S3 upload کند.
3. یک `docker-compose.staging.yml` برای محیط staging تولید کنید.

## متوسط

4. `deploy.sh` را طوری گسترش دهید که rollback به version قبلی داشته باشد (`./deploy.sh rollback`).
5. برای Nginx یک `location /metrics` اضافه کنید که فقط از IP داخلی accessible باشد.
6. یک `docker-compose.override.yml` برای development بسازید که portها را expose کند و debug را فعال کند.

## سخت

7. یک Blue-Green deployment strategy پیاده‌سازی کنید: دو نسخهٔ کامل از stack که با DNS switch می‌شوند.
8. برای PostgreSQL یک Point-in-Time Recovery (PITR) با WAL archiving تنظیم کنید.
9. یک auto-scaling policy بنویسید که بر اساس CPU usage، replicas را adjust کند.
