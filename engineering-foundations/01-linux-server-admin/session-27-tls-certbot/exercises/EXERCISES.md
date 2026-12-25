# تمرین‌های جلسهٔ ۲۷

## آسان
۱. `pytest test_tls_check.py` را اجرا کنید.
۲. `tls_check.py nginx-tls.conf` را اجرا و ۹ PASS را ببینید.

## متوسط
۳. `certbot-lab.sh` را در ef-vm اجرا و cert details را ببینید.
۴. `openssl s_client` را روی nginx با TLS config تست کنید.

## سخت
۵. یک `tls-grade.sh` بنویسید که TLS version، cipher و cert expiry را چک کند.
۶. HSTS را با `max-age=31536000; includeSubDomains` تنظیم کنید و preload را بررسی کنید.
