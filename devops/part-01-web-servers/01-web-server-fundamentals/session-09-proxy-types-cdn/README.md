# جلسهٔ ۹ — Forward Proxy، Reverse Proxy، Load Balancer و CDN

## اهداف

- تفاوت forward proxy، reverse proxy، load balancer، CDN.
- reverse proxy با nginx: `proxy_pass`، headerها، buffering.
- upstream + چند الگوریتم balance.
- `X-Forwarded-For` و چرا مهم است.

## پیش‌نیاز

جلسهٔ ۴، ۶، ۸

## مدت

۲ ساعت

## تئوری

### چهار نقش

```
Forward proxy:   client → proxy → internet   (client hides behind proxy؛ مثل VPN/corporate)
Reverse proxy:   client → proxy → backend(s) (server hides behind proxy؛ مثل nginx)
Load balancer:   reverse proxy + distribution logic (round-robin, least_conn...)
CDN:             geographically distributed reverse proxies + caching
```

### CDN

Content Delivery Network — شبکه‌ای از reverse proxyهای geographically distributed با caching تهاجمی. درخواست کاربر به نزدیک‌ترین edge می‌رسد؛ cache miss به origin می‌رود. مزایا: latency کمتر، load روی origin کمتر، جذب DDoS. نمونه: Cloudflare، Akamai، CloudFront.

### چرا reverse proxy؟

- یک IP/port عمومی برای چند backend
- TLS termination
- caching، compression، rate limit
- backendها می‌توانند private network باشند

### headerهای کلیدی

```
X-Forwarded-For: client, proxy1, proxy2   ← زنجیرهٔ client IP
X-Forwarded-Proto: https                  ← scheme اصلی
X-Real-IP: 1.2.3.4                        ← ساده‌تر، فقط یک IP
Host: app.example.com                     ← hostname درخواستی
```

Backend باید این headerها را بخواند تا IP واقعی client را ببیند.

### upstream و balance

```nginx
upstream backends {
    least_conn;                    # یا round_robin (پیش‌فرض), ip_hash
    server 10.0.0.1:8080;
    server 10.0.0.2:8080;
    server 10.0.0.3:8080 backup;    # فقط وقتی بقیه fail شدند
}
```

- `round_robin` — چرخشی (پیش‌فرض)
- `least_conn` — به instance با کمترین connection
- `ip_hash` — sticky بر اساس IP client
- `hash $request_uri consistent` — sticky بر اساس URL

## لاب

`src/lab/` — docker-compose:
- دو backend nginx که `backend-a`/`backend-b` برمی‌گردانند
- یک nginx جلویی با `proxy_pass` به upstream
- تست: درخواست‌های متوالی به backendهای مختلف می‌رسند،
  `X-Forwarded-For` ست می‌شود، و backend IP واقعی را می‌بیند.

```bash
cd src/lab && docker compose up -d && ./test.sh
```

## اشتباهات رایج

- ❌ فراموش `proxy_set_header Host $host` → backend نام اشتباه می‌بیند.
- ❌ `X-Forwarded-For` را بدون اعتماد به proxy جلویی قبول کردن → spoofing.
- ❌ backend مستقیم expose شده → bypass load balancer.
- ❌ `proxy_buffering` روی SSE/WebSocket → hang.
- ❌ تست round-robin با `worker_processes auto` → هر worker شمارندهٔ خودش را دارد و تست نتیجهٔ غلط می‌دهد (در لاب با `worker_processes 1` حل شد).

## Production checklist

- [ ] همهٔ backendها فقط روی private network
- [ ] `X-Forwarded-*` headers ست می‌شوند
- [ ] health check روی upstream (در Nginx Plus؛ در OSS با passive checks)
- [ ] timeoutها مناسب (`proxy_read_timeout`)
- [ ] backendها stateless یا session handling مشخص

## جمع‌بندی

- Reverse proxy = دروازهٔ واحد؛ load balancer = توزیع هوشمند.
- headerها را درست ست کنید تا backend IP واقعی را ببیند.

## جلسهٔ بعد

جلسهٔ ۱۰ — مدل‌های Process و Concurrency.

## لینک‌ها

- جلسهٔ ۶ — tcp-ports-sockets-keepalive
- جلسهٔ ۱۰ — concurrency-models
- جلسهٔ ۲۷ — nginx-reverse-proxy-deep (پیاده‌سازی عمیق‌تر در فاز ۲)
