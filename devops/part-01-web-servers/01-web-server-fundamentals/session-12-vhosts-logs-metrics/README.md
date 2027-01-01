# جلسهٔ ۱۲ — Virtual Hosting، Logs و Metrics

## اهداف

- name-based vs IP-based virtual hosting.
- nginx `server_name`، `default_server`، wildcard، regex.
- ترتیب matching و priority.
- TLS + SNI: چند cert روی یک IP.
- access log و error log: فرمت، فیلدها، rotate.
- metrics پایه: stub_status، Prometheus exporter (مرور).
- Apache `VirtualHost` و IIS bindings (پیش‌نمایش).

## پیش‌نیاز

جلسهٔ ۸ (DNS)، ۹

## مدت

۲ ساعت

## تئوری

### name-based vs IP-based

- **IP-based**: هر site یک IP جدا — قدیمی و پرهزینه.
- **name-based**: یک IP، چند site — client با `Host` header یا SNI hostname را می‌گوید. استاندارد modern.

### nginx server_name matching (به ترتیب)

1. `server_name` دقیق (exact)
2.-longest wildcard prefix `*.example.com`
3. longest wildcard suffix `mail.*`
4. اولین regex match (به ترتیب appearance)
5. `default_server` برای آن listen socket

اگر هیچ‌کدام match نشد → default server.

### default_server

```nginx
server {
    listen 80 default_server;
    server_name _;
    return 444;   # یا یک صفحهٔ خطا
}
```
بدون `default_server`، nginx اولین server block را به‌عنوان پیش‌فرض برمی‌دارد — گاهی unintended site را سرو می‌کند.

### SNI و TLS

وقتی HTTPS است، client قبل از cert باید hostname را بگوید → SNI در ClientHello. nginx با SNI cert درست را انتخاب می‌کند. بدون SNI → default server cert.

### access log و error log

فرمت پیش‌فرض nginx (combined):
```
$remote_addr - $remote_user [$time_local] "$request" $status $body_bytes_sent
"$http_referer" "$http_user_agent"
```
- **access log**: هر request — برای traffic analysis، debugging، security audit.
- **error log**: مشکل‌های startup/config/upstream — برای debugging.
- `log_format` سفارشی + JSON برای parsing آسان (جزئیات در فاز ۲).

### metrics پایه

- `stub_status` nginx: active connections، requests handled — متنی ساده.
- Prometheus exporter (مثل `nginx-prometheus-exporter`) برای time-series — جزئیات در جلسهٔ observability فاز ۱۰.

## لاب

`src/lab/` — یک nginx، سه site:
- `site-a.test` → "Site A"
- `site-b.test` → "Site B"
- default → "Default/444"
- تست: curl با `Host` header و `--resolve`

```bash
cd src/lab && docker compose up -d && ./test.sh
```

## اشتباهات رایج

- ❌ فراموش `default_server` → سایت اشتباه به IP ناشناس سرو می‌شود.
- ❌ `server_name` با typo → request به default می‌رود.
- ❌ دو server block روی یک port بدون تفکیک → conflict.
- ❌ regex server_name بدون anchor → match ناخواسته.
- ❌ access log خام بدون logrotate → پر شدن disk.
- ❌ log کردن headerهای حساس (Authorization, Cookie) → نشت secrets.

## Production checklist

- [ ] `default_server` با `return 444` یا صفحهٔ maintenance
- [ ] همهٔ hostnameها در server_name دقیق
- [ ] cert SAN شامل همهٔ نام‌ها
- [ ] HTTP → HTTPS redirect per-server
- [ ] access_log جدا per server؛ error_log در سطح مناسب
- [ ] logrotate برای access/error log
- [ ] stub_status فقط روی localhost/monitoring network

## جمع‌بندی

- یک IP می‌تواند هزاران site هاست کند — `server_name` کلید است.
- `default_server` را آگاهانه تنظیم کنید.
- SNI TLS را روی نام‌ها ممکن می‌کند.

## جلسهٔ بعد

جلسهٔ ۱۳ — Benchmarking و Security Baseline (پایان فاز ۱).

## لینک‌ها

- جلسهٔ ۷ — tls-pki-certificates (SNI)
- جلسهٔ ۱۳ — benchmarking-security-baseline
- جلسهٔ ۲۲ — nginx-virtual-hosts (پیاده‌سازی عمیق‌تر در فاز ۲)
- جلسهٔ ۵۱ — iis-sites-bindings (معادل IIS در فاز ۸)
