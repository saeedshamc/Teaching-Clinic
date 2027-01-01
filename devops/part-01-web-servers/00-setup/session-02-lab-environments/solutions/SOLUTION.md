# راه‌حل تمرین‌های جلسهٔ ۲

## ۱. compose
```bash
cd src/lab && docker compose up -d && docker compose ps
# سه سرویس: site-a، site-b، backend
```

## ۲. --resolve
`--resolve host:port:ip` فقط برای همان یک request DNS را override می‌کند — سیستم را تغییر نمی‌دهد و موازی‌سازی تست‌ها را آسان می‌کند. `/etc/hosts` تغییر سراسری و ماندگار است.

## ۳. Docker DNS
`hashicorp/http-echo` روی port ۵۶۷۸ listen می‌کند. تست:
```bash
docker compose exec site-a wget -qO- http://backend:5678/
# → hello-from-backend
```

## ۴. ابزارها
الان: curl، openssl، git، docker. بعداً: mkcert (session ۷ TLS)، jq (session ۳۰ nginx logging)، wrk/k6 (session ۱۳)، testssl.sh (session ۲۵).

## ۵. mkcert
```bash
mkcert -install                    # نصب CA محلی در trust store
mkdir -p certs && cd certs
mkcert "*.test" localhost 127.0.0.1
# → _wildcard.test+2.pem / .key — هرگز commit نکنید (*.key در .gitignore)
```
