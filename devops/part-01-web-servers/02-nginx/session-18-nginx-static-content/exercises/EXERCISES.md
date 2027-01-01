# تمرین‌های جلسهٔ ۱۸

## آسان

### ۱. root vs alias
تفاوت `root /var/www` و `alias /var/www` در `location /static/` چیست؟

### ۲. try_files
`try_files $uri $uri/ /index.html` چه می‌کند؟

## متوسط

### ۳. rewrite flags
`permanent`، `redirect`، `last`، `break` چه فرقی دارند؟

### ۴. SPA fallback
چرا SPAها به `try_files ... /index.html` نیاز دارند؟

## سخت

### ۵. alias trap
`location /files` (بدون `/` آخر) + `alias /var/www/files/` چه اتفاقی می‌افتد؟
