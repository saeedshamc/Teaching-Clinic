# تمرین‌های جلسهٔ ۲۶

## آسان
۱. `pytest test_nginx_advanced_lint.py` را اجرا کنید.
۲. `nginx_advanced_lint.py nginx-advanced.conf` را اجرا کنید.

## متوسط
۳. `nginx-test-upstreams.sh` را در ef-vm اجرا و upstream health را ببینید.
۴. `ip_hash` method را تست کنید — آیا session sticky می‌شود؟

## سخت
۵. `limit_req_zone` را با `$binary_remote_addr` به `$http_x_forwarded_for` تغییر دهید — مزایا/معایب را توضیح دهید.
۶. یک `proxy_cache_bypass` rule بنویسید که requestهای با `Cache-Control: no-cache` را bypass کند.
