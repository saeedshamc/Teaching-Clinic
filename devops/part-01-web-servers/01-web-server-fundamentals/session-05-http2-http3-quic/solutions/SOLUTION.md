# راه‌حل تمرین‌های جلسهٔ ۵

## ۱. ALPN
`ALPN protocol: h2` — negotiate شده در handshake.

## ۲. http_version
`2` — یعنی HTTP/2 استفاده شده.

## ۳. h2 features
Multiplexing (چند stream روی یک connection)، HPACK (header compression)، stream prioritization، binary framing. Server push منسوخ شد.

## ۴. HTTP/3
TCP head-of-line blocking را حل می‌کند — در QUIC هر stream مستقل است، packet loss یک stream بقیه را متوقف نمی‌کند. UDP چون QUIC روی UDP پیاده شد (TCP قابل تغییر نیست).

## ۵. migration
```nginx
server {
    listen 80;
    server_name lab.test;
    return 301 https://$host$request_uri;
}
server {
    listen 443 ssl;
    http2 on;
    # ... tls + location
}
```
