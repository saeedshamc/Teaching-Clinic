# راه‌حل تمرین‌های جلسهٔ ۱۱

## ۱. matching
ترتیب: exact → longest wildcard prefix → longest wildcard suffix → اولین regex → default_server.

## ۲. default_server
بدون آن nginx اولین server block در config را default می‌کند — ممکن است یک site واقعی به IP/host ناشناس سرو شود.

## ۳. regex
```nginx
server {
    listen 8080;
    server_name ~^api\.(?<sub>.+)\.example\.com$;
    return 200 "api for $sub\n";
}
```
تست: `curl --resolve api.v1.example.com:PORT:127.0.0.1 ...`

## ۴. SNI
در HTTPS، client قبل از اینکه cert ببیند باید hostname را بگوید (چون cert رمزنگاری‌شده نیست ولی باید قبل از handshake انتخاب شود). در HTTP ساده، Host header بعد از request می‌آید و plaintext است.

## ۵. cert per vhost
با SNI شدنی است — هر server block `ssl_certificate` خودش را دارد و nginx بر اساس SNI انتخاب می‌کند. محدودیت: client بدون SNI (خیلی قدیمی) فقط default cert را می‌گیرد.
