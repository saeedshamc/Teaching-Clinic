# جلسهٔ ۲۱ — Upstreams و Load Balancing

## اهداف

- `upstream` block و چند backend پشت یک nginx.
- الگوریتم‌های load balancing: round-robin، least_conn، ip_hash، hash.
- `backup` servers و failover.
- Passive health checks: `max_fails` و `fail_timeout`.
- `keepalive` به upstream (connection reuse).

## پیش‌نیاز

جلسهٔ ۱۹ و ۲۰

## مدت

۲ ساعت

## تئوری

### چرا upstream؟

بدون upstream فقط یک backend دارید. upstream به nginx اجازه می‌دهد درخواست‌ها را بین چند server توزیع کند — basis تمام load balancing و HA.

```nginx
upstream app {
    least_conn;
    server app1:8080;
    server app2:8080;
    server app3:8080 backup;
    keepalive 32;
}

server {
    location / {
        proxy_pass http://app;
    }
}
```

### الگوریتم‌ها

| directive | رفتار | چه زمانی |
|---|---|---|
| (پیش‌فرض) | round-robin | backendها همسان |
| `least_conn` | به server با کمترین connection فعال | backendهای با latency متفاوت |
| `ip_hash` | hash روی client IP → همان client همیشه همان server | session stickiness بدون cookie |
| `hash $key consistent` | hash روی هر key + ketama consistent | cache-friendly distribution، rebalancing حداقلی |
| `random two least_conn` | دو server تصادفی → least_conn | upstream بزرگ |

نکتهٔ مهم `ip_hash`: فقط روی IPv4 کار می‌کند مگر `ip_hash ipv6;` و sticky نیست اگر backend برود — client به server دیگری می‌رود.

### Passive health checks

nginx health check فعال (active probing) ندارد — فقط **passive**:

```nginx
server app2:8080 max_fails=3 fail_timeout=30s;
```

- هر failed attempt (connect error یا timeout طبق `proxy_next_upstream`) یک fail حساب می‌شود.
- بعد از `max_fails` fail در بازهٔ `fail_timeout`، server برای `fail_timeout` غیرفعال می‌شود.
- بعد از آن باز یک chance می‌گیرد (half-open recovery).

این یعنی nginx خودش upstream را probe نمی‌کند — فقط از روی ترافیک واقعی fail را تشخیص می‌دهد. اگر ترافیک نباشد، backend مرده کشف نمی‌شود.

### backup و down

- `server x backup;` → فقط وقتی همهٔ non-backup serverها در دسترس نیستند استفاده می‌شود.
- `server x down;` → همیشه غیرفعال (برای نگه‌داشتن در config).

### keepalive به upstream

پیش‌فرض: هر request یک TCP connection جدید به backend باز می‌کند — overhead handshake. `keepalive` در upstream + پاک کردن `Connection` header، connectionها را بین requestها reuse می‌کند:

```nginx
upstream app {
    server app1:8080;
    keepalive 32;              # حداکثر idle connections به هر worker
}
# در location:
proxy_http_version 1.1;
proxy_set_header Connection "";
```

بدون این دو خط، keepalive بی‌اثر است چون nginx هدر `Connection: close` می‌فرستد.

## لاب

`src/lab/` — ۱ nginx + ۳ python backend که `X-Backend` header برمی‌گردانند:

1. **round-robin** — ۹ request → توزیع مساوی بین ۳ backend
2. **ip_hash** — همان client IP → همیشه همان backend
3. **hash consistent** — همان URI → همان backend
4. **least_conn** — config verify
5. **passive health check** — stop کردن یک backend → بعد از `max_fails` request، nginx آن را skip می‌کند و همهٔ پاسخ‌ها 200 می‌مانند
6. **keepalive** — کانفیگ + پاسخ‌ها سالم

```bash
cd src/lab && docker compose up -d && ./test.sh
```

## چه چیزهایی اشتباه پیش می‌رود

- ❌ `ip_hash` را «sticky session» کامل دانستن — backend مرده → client به جای دیگر می‌رود.
- ❌ انتظار active health check از nginx — ندارد! برای آن به `nginx-plus` یا external checker (مثل `nginx_upstream_check_module` یا consul-template) نیاز است.
- ❌ `keepalive` بدون `proxy_set_header Connection ""` → هیچ اثری ندارد.
- ❌ `least_conn` وقتی backendها دقیقاً همسان‌اند → round-robin کافی است و ساده‌تر.
- ❌ upstream hostname با IP caching در nginx → container recreate → IP کهنه (مثل جلسهٔ ۲۰؛ در production `resolver` + variable استفاده کنید).

## Production checklist

- [ ] همهٔ upstreamها `least_conn` یا hash مناسب + `max_fails`/`fail_timeout` تنظیم‌شده
- [ ] `backup` server برای سرویس‌های critical
- [ ] `keepalive` + HTTP/1.1 + `Connection ""` برای upstream reuse
- [ ] sticky session فقط وقتی واقعاً لازم است (ip_hash یا cookie-based در app)
- [ ] برای health check واقعی: passive + monitoring بیرونی یا ingress controller

## جمع‌بندی

- upstream = نام مستعار برای گروه backendها + الگوریتم توزیع.
- passive health check تنها مکانیزم built-in nginx است — بر اساس ترافیک واقعی.
- keepalive بزرگ‌ترین بهینه‌سازی connection-level برای backendهای پر-ترافیک است.

## جلسهٔ بعد

جلسهٔ ۲۲ — Nginx Caching.

## لینک‌ها

- جلسهٔ ۱۹ — nginx-reverse-proxy
- جلسهٔ ۲۰ — nginx-proxy-advanced
- جلسهٔ ۲۲ — nginx-caching
- جلسهٔ ۳۶ — nginx-troubleshooting
