# جلسهٔ ۲۰ — Proxy Advanced: Buffering، WebSocket و gRPC

## اهداف

- `proxy_buffering` و چه زمانی باید off شود.
- WebSocket از طریق nginx: Upgrade headers.
- gRPC: `grpc_pass` و HTTP/2 backend.
- `proxy_request_buffering` برای upload.
- SSE (Server-Sent Events) پیکربندی.

## پیش‌نیاز

جلسهٔ ۱۹

## مدت

۲.۵ ساعت

## تئوری

### proxy_buffering

```
proxy_buffering on (default):
  upstream → nginx buffer → client
  → سریع برای client کند، memory per connection

proxy_buffering off:
  upstream → client مستقیم
  → لازم برای SSE، WebSocket، streaming
```

### WebSocket

WebSocket با HTTP Upgrade شروع می‌شود:

```
Client → GET /chat HTTP/1.1
         Upgrade: websocket
         Connection: Upgrade
         Sec-WebSocket-Key: ...
         Sec-WebSocket-Version: 13

Server → 101 Switching Protocols
         Upgrade: websocket
         Connection: Upgrade
         Sec-WebSocket-Accept: ...
```

nginx باید این headerها را pass کند:

```nginx
proxy_http_version 1.1;
proxy_set_header Upgrade    $http_upgrade;
proxy_set_header Connection "upgrade";
proxy_read_timeout 3600s;   # WS long-lived
proxy_send_timeout 3600s;
```

### gRPC

gRPC روی HTTP/2 کار می‌کند — `grpc_pass` به backend h2c:

```nginx
grpc_pass grpc://backend:50051;
```

backend باید HTTP/2 cleartext (h2c) یا TLS پشتیبانی کند.

### proxy_request_buffering

برای upload بزرگ: `off` → nginx همزمان forward می‌کند (کمتر memory، بیشتر latency برای client).

## لاب

`src/lab/` — سه demo:
1. **WebSocket echo** — python stdlib WS server + nginx + python WS client → handshake + echo verify
2. **Buffering** — SSE-style endpoint با buffering on/off → مقایسهٔ رفتار
3. **gRPC config** — `grpc_pass` directive با `nginx -t` validate (runtime gRPC به backend h2 نیاز دارد — صادقانه علامت می‌خورد)

```bash
cd src/lab && docker compose up -d && ./test.sh
```

## چه چیزهایی اشتباه پیش می‌رود

- ❌ فراموش `proxy_http_version 1.1` برای WS → upgrade fail.
- ❌ `Connection: close` به‌جای upgrade → WS قطع می‌شود.
- ❌ `proxy_read_timeout` پیش‌فرض 60s → WS بعد ۶۰s می‌میرد.
- ❌ `proxy_buffering on` برای SSE → eventها batch می‌شوند.
- ❌ gRPC روی HTTP/1.1 → fail.
- ❌ upstream hostname را با IP caching nginx → وقتی backend container recreate شود IP عوض می‌شود و nginx به IP قدیمی می‌زند (در لاب با restart front حل شد؛ در production از `resolver` + متغیر استفاده کنید).

## Production checklist

- [ ] WS: `proxy_http_version 1.1` + Upgrade headers + timeout بالا
- [ ] SSE: `proxy_buffering off` + `X-Accel-Buffering: no` از backend
- [ ] gRPC: backend h2c/h2 + `grpc_pass`
- [ ] upload بزرگ: `client_max_body_size` + `proxy_request_buffering` مناسب

## جمع‌بندی

- buffering برای throughput، off برای streaming.
- WS = HTTP Upgrade → persistent connection → timeout بالا.
- gRPC = HTTP/2 + `grpc_pass`.

## جلسهٔ بعد

جلسهٔ ۲۱ — Upstreams و Load Balancing.

## لینک‌ها

- جلسهٔ ۱۹ — nginx-reverse-proxy
- جلسهٔ ۲۱ — nginx-upstreams-lb
- جلسهٔ ۲۸ — nginx-rate-limiting
