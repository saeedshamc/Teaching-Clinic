# تمرین‌های جلسهٔ ۱۴۴

## آسان

### ۱. Asset types
`ASSET_TYPES['.glb']` چه cache strategy دارد؟

### ۲. Cache headers
`getCacheHeaders('/main.abc.js', true)` چه برمی‌گرداند؟

## متوسط

### ۳. CDN URL
`cdnUrl('/model.glb', 'https://cdn.com', 'v2')` چه برمی‌گرداند؟

### ۴. Compression
`estimateCompression(1000, 'brotli')` و `estimateCompression(1000, 'gzip')` — کدام کمتر؟

## سخت

### ۵. Nginx config
`NGINX_CONFIG` را بررسی کنید — آیا GLB location دارد؟ compression؟

### ۶. Cache strategy
برای هر file type، `recommendCacheStrategy()` چه پیشنهاد می‌دهد؟

## خیلی سخت

### ۷. CDN failover
یک system طراحی کنید که CDN fail → origin fallback.

### ۸. Cache invalidation
یک strategy برای cache invalidation بنویسید — وقتی asset update می‌شود.
