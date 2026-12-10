# پاسخ تمرین‌ها — جلسه ۸۶

## آسان
۱. reverse proxy — HTTPS termination، static files، caching.
۲. process manager — auto restart، clustering.

## متوسط
۳. `sudo certbot --nginx -d example.com`.
۴. `pm2 reload` برای zero-downtime.

## سخت
۵. `upstream` block با چند server + `least_conn`.
۶. `pm2 reload` یا Docker rolling update.
