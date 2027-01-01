# جلسهٔ ۱۹ — Nginx Reverse Proxy:

## اهداف

- `proxy_pass` و URI mapping (با/بدون trailing slash).
- `proxy_set_header`های ضروری.
- timeoutها: connect/send/read.
- buffering و `proxy_request_buffering`.
- WebSocket upgrade (مقدمه برای جلسهٔ ۲۰).
- upstream vs proxy_pass مستقیم.

## پیش‌نیاز

جلسهٔ ۹ (proxies)، ۱۸

## مدت

۲.۵ ساعت

## تئوری

### proxy_pass URI mapping

```nginx
location /api/ {
    proxy_pass http://backend/;    # /api/users → backend/users (strip /api/)
}
location /api2/ {
    proxy_pass http://backend;     # /api2/users → backend/api2/users (no strip)
}
```

Trailing slash روی proxy_pass تعیین می‌کند URI بازنویسی شود یا نه.

### headerهای ضروری

```nginx
proxy_set_header Host              $host;
proxy_set_header X-Real-IP         $remote_addr;
proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_set_header X-Forwarded-Host  $host;
proxy_set_header X-Forwarded-Port  $server_port;
```

بدون `Host $host`، backend نام اشتباه می‌بیند و virtual host نمی‌شناسد.

### timeoutها

| Directive | پیش‌فرض | معنی |
|---|---|---|
| `proxy_connect_timeout` | 60s | TCP connect به upstream |
| `proxy_send_timeout` | 60s | نوشتن request به upstream |
| `proxy_read_timeout` | 60s | صبر برای پاسخ upstream |

backend کند → `504 Gateway Time-out` بعد از `proxy_read_timeout`.

### buffering

`proxy_buffering on` (پیش‌فرض): nginx پاسخ upstream را در buffer می‌گیرد بعد به client می‌فرستد — خوب برای throughput، بد برای SSE/WebSocket.

## لاب

`src/lab/` — سه backend:
- `app` — nginx برمی‌گرداند headers + body
- `slow` — python با sleep 3s (برای timeout demo)
- `echo` — برمی‌گرداند همهٔ headers دریافتی

front nginx با proxy_pass + headers + timeoutهای مختلف.

```bash
cd src/lab && docker compose up -d && ./test.sh
```

## چه چیزهایی اشتباه پیش می‌رود

- ❌ فراموش `Host $host` → backend 404 یا default vhost.
- ❌ `proxy_read_timeout` پیش‌فرض برای SSE/WebSocket → disconnect.
- ❌ `proxy_pass http://backend` بدون `/` → URI doubling.
- ❌ backend IP را hardcode → scaling مشکل.
- ❌ `proxy_buffering on` برای SSE → hang.

## Production checklist

- [ ] همهٔ `X-Forwarded-*` headers ست
- [ ] `Host $host` همیشه
- [ ] timeoutها متناسب با backend (read برای long-polling بیشتر)
- [ ] upstream block برای چند backend
- [ ] `proxy_next_upstream` برای failover
- [ ] access_log با `$upstream_*` variables

## جمع‌بندی

- `proxy_pass` با `/` آخر = strip prefix.
- headerها را کامل ست کنید.
- timeoutها را بشناسید — 504 معمولاً یعنی backend کند است نه nginx.

## جلسهٔ بعد

جلسهٔ ۲۰ — Proxy Advanced: buffering، WebSocket، gRPC.

## لینک‌ها

- جلسهٔ ۹ — proxies-and-load-balancing
- جلسهٔ ۲۰ — nginx-proxy-advanced (WebSocket، gRPC، buffering عمیق)
- جلسهٔ ۲۱ — nginx-upstreams-lb
