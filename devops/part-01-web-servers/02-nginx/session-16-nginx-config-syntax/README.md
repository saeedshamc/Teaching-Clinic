# جلسهٔ ۱۶ — ساختار کانفیگ Nginx

## اهداف

- سطوح کانفیگ: `main` → `events` → `http` → `server` → `location`.
- `nginx -t` و ترتیب include.
- directive inheritance و override.
- متغیرها، `map`، و context هر directive.
- ساختار فایل‌های پیش‌فرض (`nginx.conf`، `conf.d/*.conf`، `sites-enabled`).

## پیش‌نیاز

جلسهٔ ۱۵

## مدت

۲ ساعت

## تئوری

### درخت کانفیگ

```
nginx.conf (main context)
├── user, worker_processes, error_log, pid...
├── events { worker_connections, use epoll... }
└── http {
      include mime.types;
      log_format, access_log, sendfile...
      ├── upstream { server ... }
      ├── map $var $result { ... }
      ├── server {
      │     listen, server_name, ssl...
      │     ├── location /path { ... }
      │     ├── location ~ regex { ... }
      │     └── if (...) { ... }   ← در location/server
      └── server { ... }
    }
```

هر directive فقط در contextهای مشخصی معتبر است — `nginx -t` خطا می‌دهد اگر در جای غلط باشد.

### inheritance

- اکثر directiveها **به پایین inherit** می‌شوند (از http → server → location).
- برخی **array-like** هستند و merge می‌شوند (مثل `add_header` — در location تعریف شود، همهٔ parent headerها را پاک می‌کند مگر دوباره تعریف شوند).
- `add_header` و `access_log` و `error_log` مهم‌ترین استثناها هستند.

### ترتیب include

```
/etc/nginx/nginx.conf
  └── include /etc/nginx/conf.d/*.conf   ← به ترتیب الفبا
```

### variable و map

```nginx
map $http_user_agent $is_bot {
    default 0;
    ~*bot    1;
}
```

## لاب

`src/lab/` — nginx با کانفیگ کامل چندسطحی:
- main: worker_processes، error_log
- events: worker_connections
- http: sendfile، log_format سفارشی
- server: listen، server_name، set header
- location: static، regex، nested
- تست: `nginx -t`، requests به هر location، inheritance check

```bash
cd src/lab && docker compose up -d && ./test.sh
```

## چه چیزهایی اشتباه پیش می‌رود

- ❌ directive در context غلط → `nginx -t` fail با "directive is not allowed here".
- ❌ `}` جاافتاده → syntax error.
- ❌ `add_header` در location → headerهای parent پاک می‌شوند.
- ❌ include با ترتیب الفبای غیرمنتظره → config override.
- ❌ `nginx -t` بیرون از شبکه‌ای که upstream hostnameها resolve می‌شوند → `host not found in upstream` (در لاب باید داخل compose network اجرا شود).

## Production checklist

- [ ] `nginx -t` قبل از reload
- [ ] یک فایل per site یا per concern
- [ ] include ترتیب‌دار و قابل پیش‌بینی
- [ ] کامنت برای directiveهای غیر obvious

## جمع‌بندی

- کانفیگ درختی است: main → events → http → server → location.
- inheritance با استثناهای مهم (add_header).
- `nginx -t` همیشه قبل از reload.

## جلسهٔ بعد

جلسهٔ ۱۷ — server/location matching و precedence.

## لینک‌ها

- جلسهٔ ۱۵ — nginx-installation
- جلسهٔ ۱۷ — nginx-server-location-matching
- جلسهٔ ۳۱ — nginx-security-hardening («if is evil»)
