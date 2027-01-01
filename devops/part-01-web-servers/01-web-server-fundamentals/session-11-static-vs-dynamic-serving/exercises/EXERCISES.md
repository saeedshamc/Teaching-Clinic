# تمرین‌های جلسهٔ ۱۰

## آسان

### ۱. SAPI
`php_sapi_name()` چه برمی‌گرداند؟ تفاوت FPM-FCGI با CGI چیست؟

### ۲. socket vs TCP
`fastcgi_pass unix:/run/php-fpm.sock` را امتحان کنید — چرا Unix socket بهتر است؟

## متوسط

### ۳. WSGI
یک WSGI app ساده با Python `wsgiref` بنویسید و با curl تست کنید.

### ۴. params
`fastcgi_param`های گم‌شده را پیدا کنید — کدام متغیرها باید حتماً ست شوند؟

## سخت

### ۵. FPM pool
`pm = dynamic` و `pm.max_children` را تنظیم کنید — با load test ببینید چه اتفاقی می‌افتد وقتی pool پر می‌شود.
