# پروژهٔ جلسهٔ ۱۰ — Multi-Language Gateway

یک nginx بسازید که:
- `/php/*` → PHP-FPM
- `/py/*` → Gunicorn (WSGI app ساده)
- `/` → static files

با docker-compose هر سه را بالا بیاورید و تست کنید.

## راه‌حل

سه service: `nginx`، `php-fpm` (با index.php)، `python` (با app.py WSGI). nginx با locationهای جدا route می‌کند.
