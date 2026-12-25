# راه‌حل تمرین‌های جلسهٔ ۲۵

## آسان
```bash
cd src && python -m pytest test_nginx_lint.py -v   # 3 passed
python nginx_lint.py nginx-lab.conf                 # lint done (no warnings)
```

## متوسط
upstream با ۲ server:
```nginx
upstream api_backend {
    server 127.0.0.1:8000;
    server 127.0.0.1:8001;
    # nginx round-robin predefault
}
```
`nginx-lab.sh` در ef-vm → static:200, api proxy:200/404, 404 page:404.

## سخت
PHP-FPM:
```nginx
location ~ \.php$ {
    fastcgi_pass unix:/run/php/php8.3-fpm.sock;
    fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
    include fastcgi_params;
}
```
