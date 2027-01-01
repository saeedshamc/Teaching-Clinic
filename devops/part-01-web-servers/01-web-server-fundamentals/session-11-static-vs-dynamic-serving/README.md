# جلسهٔ ۱۱ — Static و Dynamic Content، CGI، FastCGI، WSGI/ASGI و Servlet

## اهداف

- تفاوت static و dynamic content و کجا هرکدام سرو می‌شوند.
- CGI چیست و چرا مرد.
- FastCGI: پروتکل persistent process برای app server.
- WSGI (sync Python) و ASGI (async) — در سطح مفهومی و یک نمونهٔ واقعی.
- Servlet/Jakarta EE: مدل request→servlet در Java (Tomcat در فاز ۷).
- nginx `fastcgi_pass` و Apache `ProxyPass fcgi://`.
- PHP-FPM به‌عنوان نمونهٔ واقعی FastCGI.

## پیش‌نیاز

جلسهٔ ۴، ۹، ۱۰

## مدت

۲ ساعت

## تئوری

### Static vs Dynamic

- **Static**: فایل آماده روی disk — nginx/Apache مستقیم با `sendfile` می‌فرستند، بدون process اضافه. سریع‌ترین حالت.
- **Dynamic**: محتوایی که در لحظهٔ request تولید می‌شود — نیاز به app runtime (PHP، Python، Java).
- بهینه‌سازی رایج: static را web server سرو کند، dynamic را به app server proxy کند.

### Servlet (Java)

در Java، به‌جای CGI از **servlet** استفاده می‌شود — یک Java class که web container (Tomcat، Jetty، Undertow) آن را در JVM persistent لود می‌کند و `service(request, response)` صدا می‌زند. JSP روی servlet سوار می‌شود. جزئیات در فاز ۷.

### CGI (قدیمی)

هر request → web server یک process جدید می‌سازد → CGI script را اجرا می‌کند → process می‌میرد.
```
Request → httpd fork+exec perl/php script → stdout → response
```
هزینه: fork+exec per request — بسیار کند در ترافیک بالا.

### FastCGI

app server (مثل PHP-FPM) processهای persistent نگه می‌دارد و با web server از طریق socket (TCP یا Unix) با پروتکل باینری FastCGI حرف می‌زند.
```
nginx ──FastCGI──> php-fpm (pool of workers)
```
مزایا: process reuse، pooling، جداسازی web server از app runtime.

### WSGI و ASGI

- **WSGI** (Python): sync interface — هر request یک callable.
- **ASGI** (Python async): پشتیبانی WebSocket، HTTP/2، lifespan.
- سرورهای مانند Gunicorn (WSGI)، Uvicorn (ASGI) این interface را پیاده می‌کنند.

```
Client → nginx → gunicorn/uvicorn → WSGI/ASGI app
```

## لاب

`src/lab/` — nginx + PHP-FPM:
- `index.php` که `$_SERVER` را برمی‌گرداند
- nginx با `fastcgi_pass` به php-fpm
- تست: GET، POST، header `X-Forwarded-For`، php version

```bash
cd src/lab && docker compose up -d && ./test.sh
```

## اشتباهات رایج

- ❌ `fastcgi_pass` به port اشتباه → 502 Bad Gateway.
- ❌ `SCRIPT_FILENAME` اشتباه → `File not found.` (۴۰۴ از FPM).
- ❌ `fastcgi_param` گم‌شده → app متغیرهای `$_SERVER` را نمی‌بیند.
- ❌ اجرای PHP-FPM با root → ریسک امنیتی.

## Production checklist

- [ ] FastCGI روی Unix socket (not TCP) برای latency کمتر
- [ ] `pm` settings در FPM متناسب با RAM
- [ ] `security.limit_extensions` فقط `.php`
- [ ] user جدا برای FPM pool
- [ ] nginx `fastcgi_read_timeout` برای requestهای طولانی

## جمع‌بندی

- CGI مُرد چون per-request process overhead داشت.
- FastCGI = persistent app processes + binary protocol.
- WSGI/ASGI = همان ایده برای Python.

## جلسهٔ بعد

جلسهٔ ۱۲ — Virtual Hosting، Logs و Metrics.

## لینک‌ها

- جلسهٔ ۹ — proxies-and-load-balancing
- جلسهٔ ۱۲ — vhosts-logs-metrics
- جلسهٔ ۲۹ — nginx-php-fpm-deep (پیاده‌سازی عمیق‌تر در فاز ۲)
- جلسهٔ ۹۳ — tomcat-servlets (servlet container در فاز ۷)
