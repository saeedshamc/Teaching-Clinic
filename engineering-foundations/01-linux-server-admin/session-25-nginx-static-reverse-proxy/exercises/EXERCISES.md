# تمرین‌های جلسهٔ ۲۵

## آسان
۱. `pytest test_nginx_lint.py` را اجرا کنید.
۲. `nginx_lint.py nginx-lab.conf` را اجرا کنید.

## متوسط
۳. `nginx-lab.sh` را در ef-vm اجرا و curl خروجی‌ها را ببینید.
۴. upstream را با ۲ backend (8000 و 8001) تغییر دهید و round-robin را توضیح دهید.

## سخت
۵. `nginx_lint.py` را گسترش دهید تا `ssl_certificate` و `server_name` را هم چک کند.
۶. یک `location ~ \.php$` block برای PHP-FPM اضافه کنید (fastcgi_pass).
