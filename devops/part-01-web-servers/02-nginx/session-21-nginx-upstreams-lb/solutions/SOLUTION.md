# راه‌حل تمرین‌های جلسهٔ ۲۱

## ۱. upstream syntax
`http://app` → URI کامل client دست‌نخورده به upstream می‌رود (`/api/x` → `/api/x`). `http://app/` → phần matching location جایگزین می‌شود (`location /api/` + `proxy_pass http://app/` → `/api/x` به `/x` می‌رود).

## ۲. algorithms
- backendهای همسان → round-robin (پیش‌فرض، ساده‌ترین)
- session stickiness → `ip_hash` یا `hash $cookie_sessionid consistent`
- cache-friendly → `hash $request_uri consistent` (consist hashing → rebalancing حداقلی وقتی سروری اضافه/کم می‌شود)

## ۳. passive health check
بعد از ۳ attempt ناموفق در بازهٔ ۳۰s → server برای ۳۰s «unavailable» علامت می‌خورد و requestها به آن نمی‌روند؛ بعد از آن یک probe می‌گیرد. اگر backend بدون ترافیک بمیرد، nginx هرگز نمی‌فهمد — fail فقط با ترافیک واقعی تشخیص داده می‌شود. برای تشخیص فعال به health check خارجی نیاز است.

## ۴. keepalive
keepalive connectionهای idle به upstream نگه می‌دارد، ولی nginx به‌صورت پیش‌فرض `Connection: close` می‌فرستد → upstream هر بار connection را می‌بندد → keepalive بلااستفاده می‌ماند. HTTP/1.1 + `Connection ""` لازم است تا connection باز بماند.

## ۵. backup vs down
`backup` → فقط وقتی همهٔ non-backup serverها unavailable باشند استفاده می‌شود (failover واقعی). `down` → همیشه غیرفعال؛ برای نگه‌داشتن server در config بدون استفاده (مثلاً برای/drain کردن تدریجی یا مستند کردن).

## ۶. ip_hash limits
- همهٔ clientها پشت یک CDN/proxy → یک IP → همه به یک backend (بدون توزیع)
- IPv4 only مگر `ip_hash ipv6`
- backend failover → sticky mapping می‌شکند → sessionها می‌پرند
- جایگزین: `hash $cookie_sessionid consistent` (application-level stickiness) یا session در Redis/DB تا stickiness کلاً لازم نباشد
