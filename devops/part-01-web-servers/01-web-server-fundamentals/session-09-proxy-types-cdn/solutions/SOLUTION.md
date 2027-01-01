# راه‌حل تمرین‌های جلسهٔ ۹

## ۱. XFF
بدون XFF، backend فقط IP proxy را می‌بیند — rate limiting، logging، geo-blocking همه اشتباه می‌شوند.

## ۲. least_conn
به instance با کمترین connection فعال می‌فرستد — برای requestهای طولانی‌مدت (SSE، upload) بهتر از round_robin.

## ۳. ip_hash
`ip_hash;` در upstream → hash IP client → همیشه همان backend. برای sessionهای sticky بدون cookie.

## ۴. health check
Nginx OSS passive است: اگر `proxy_next_upstream` پیش‌فرض (error/timeout) فعال باشد، request بعدی به backend بعدی می‌رود. Active health check فقط در Nginx Plus است.

## ۵. buffering
`proxy_buffering on` (پیش‌فرض) پاسخ را کامل می‌گیرد بعد می‌فرستد — خوب برای throughput ولی برای SSE/WebSocket باید `off` شود.
