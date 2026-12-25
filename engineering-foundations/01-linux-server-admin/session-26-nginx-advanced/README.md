# جلسهٔ ۲۶ — Nginx Advanced: Load Balancing، Caching، Compression، Rate Limiting

## اهداف یادگیری
- upstream load balancing methods
- proxy cache برای backend responses
- gzip/brotli compression
- rate limiting با limit_req/limit_conn
- HTTP/2 و HTTP/3

## پیش‌نیازها
- جلسهٔ ۲۵ (nginx basics)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Load Balancing methods

```nginx
upstream api_cluster {
    least_conn;                    # به server با کمترین connections
    # ip_hash;                     # session persistence بر اساس IP
    # hash $request_uri consistent; # بر اساس URI
    # random two least_conn;        # Power of Two Choices

    server 127.0.0.1:8000 weight=3 max_fails=3 fail_timeout=30s;
    server 127.0.0.1:8001 weight=1;
    server 127.0.0.1:8002 backup;   # فقط وقتی بقیه fail
    keepalive 64;
}
```

| Method | کی | چه وقت |
|---|---|---|
| round-robin (default) | ساده | بدون state |
| least_conn | load-aware | uneven request times |
| ip_hash | sticky sessions | session state روی سرورها |
| hash $uri | cache-friendly | یکسان‌سازی cache |
| backup | failover | HA |

## مبحث ۲ — Proxy Cache

```nginx
proxy_cache_path /var/cache/nginx/api levels=1:2 keys_zone=api_cache:10m
                 max_size=1g inactive=60m use_temp_path=off;

location /api/ {
    proxy_cache api_cache;
    proxy_cache_methods GET HEAD;
    proxy_cache_valid 200 60m;
    proxy_cache_valid 404 1m;
    proxy_cache_key "$scheme$request_method$host$request_uri";
    add_header X-Cache-Status $upstream_cache_status;
    proxy_pass http://api_cluster/;
}
```

- `X-Cache-Status`: HIT/MISS/BYPASS/EXPIRED — debug caching
- `proxy_cache_bypass $http_cache_control` برای no-cache requests

## مبحث ۳ — Compression

```nginx
gzip on;
gzip_types text/css application/javascript application/json image/svg+xml;
gzip_min_length 1024;
gzip_comp_level 6;
# gzip_vary on;  # برای CDN/proxy chains

# brotli (module جداگانه — nginx-module-brotli)
# brotli on;
# brotli_types text/css application/javascript;
```

Brotli معمولاً ۱۵-۲۰% بهتر از gzip — اگر module موجود است استفاده کنید.

## مبحث ۴ — Rate Limiting

```nginx
limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;
limit_req_zone $binary_remote_addr zone=login_limit:10m rate=5r/m;
limit_conn_zone $binary_remote_addr zone=conn_limit:10m;

location /api/ {
    limit_req zone=api_limit burst=20 nodelay;
    limit_conn conn_limit 10;
    proxy_pass http://api_cluster/;
}
```

- `burst=20 nodelay` = اجازهٔ burst تا ۲۰ request بدون delay
- `limit_conn` = حداکثر concurrent connections per IP
- برای login: `limit_req zone=login_limit burst=3` سخت‌گیرانه‌تر

## مبحث ۵ — HTTP/2 و HTTP/3

```nginx
listen 443 ssl http2;    # HTTP/2 over TLS
# HTTP/3 (QUIC) نیازمند nginx 1.25+ و quiche module:
# listen 443 quic reuseport;
# http3 on;
```

HTTP/2: multiplexing، header compression، server push (deprecated). HTTP/3: QUIC روی UDP — بهتر برای packet loss.

## کد
- `src/nginx-advanced.conf` — complete advanced config
- `src/nginx_advanced_lint.py` + tests — lint برای advanced features (۳ تست پاس)

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| cache always MISS | proxy_cache_key فرق می‌کند | `$scheme$request_method$host$request_uri` standard |
| rate limit too strict | burst کم | `burst=50 nodelay` برای APIs پرtraffic |
| gzip روی binary | gzip_types شامل images نیست | فقط text types |
| upstream همه down | max_fails-triggered | `fail_timeout` را چک کنید |
| HTTP/2 not working | listen directive قدیمی | `listen 443 ssl http2` نه `listen 443 http2 ssl` |
| cache poisoning | user input در key | key را با scheme+host+uri محدود کنید |

## بهترین Practices
- `least_conn` برای API clusters
- `backup` server برای HA
- `proxy_cache_valid` بر اساس endpoint (GET=long, POST=no cache)
- rate limit روی auth endpoints سخت‌گیرانه‌تر
- `X-Cache-Status` header برای debugging
- Brotli > gzip اگر موجود است

## جمع‌بندی

Nginx advanced features را پوشش دادید — production-grade config.

**جلسهٔ بعدی:** session-27 — TLS با Let's Encrypt و certbot

## لینک‌های مرتبط
- `07-seo-web-performance/session-182` — caching/CDN از SEO view
