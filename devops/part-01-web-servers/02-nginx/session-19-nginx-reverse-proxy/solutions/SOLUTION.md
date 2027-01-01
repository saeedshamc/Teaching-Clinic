# راه‌حل تمرین‌های جلسهٔ ۱۹

## ۱. proxy_pass mapping
`http://backend/` → `/api/users` به `backend/users` (strip). `http://backend` → `/api/users` به `backend/api/users` (keep).

## ۲. headers
`Host` (vhost)، `X-Real-IP`/`X-Forwarded-For` (client IP)، `X-Forwarded-Proto` (scheme)، `X-Forwarded-Host`/`Port`.

## ۳. timeout
وقتی upstream در `proxy_read_timeout` پاسخ ندهد → 504. برای long-polling/SSE باید بیشتر شود یا `proxy_buffering off` + timeout مناسب.

## ۴. buffering
برای SSE، WebSocket، یا streaming responses — و وقتی می‌خواهید client تاخیر upstream را مستقیم حس کند.

## ۵. upstream vs direct
upstream: چند server، load balancing، health checks (passive)، keepalive connections. direct: فقط یک backend.
