# تمرین‌های جلسهٔ ۲۱

## آسان

### ۱. upstream syntax
تفاوت `proxy_pass http://app;` و `proxy_pass http://app/;` در mapping URI چیست؟

### ۲. algorithms
کدام الگوریتم برای هر سناریو مناسب‌تر است: backendهای همسان، session stickiness، cache-friendly distribution؟

## متوسط

### ۳. passive health check
`max_fails=3 fail_timeout=30s` دقیقاً چه رفتاری دارد؟ اگر backend بدون ترافیک بمیرد چه اتفاقی می‌افتد؟

### ۴. keepalive
چرا `keepalive 32;` در upstream بدون `proxy_http_version 1.1` و `proxy_set_header Connection ""` بی‌اثر است؟

## سخت

### ۵. backup vs down
تفاوت `server x backup;` و `server x down;` چیست و هر کدام چه زمانی استفاده می‌شود؟

### ۶. ip_hash limits
`ip_hash` چه مشکلاتی دارد؟ (پشت CDN، IPv6، backend failover) چه جایگزین‌هایی پیشنهاد می‌دهید؟
