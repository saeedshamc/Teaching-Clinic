# پروژهٔ جلسهٔ ۲۰ — Notification Gateway

یک nginx config بسازید که سه مسیر داشته باشد:

1. `/chat` — WebSocket به backend با echo، timeout بالا، upgrade headers
2. `/events` — SSE با `proxy_buffering off` و `X-Accel-Buffering` propagation
3. `/grpc` — `grpc_pass` به upstream gRPC (config-only)

از `src/lab/` فعلی به‌عنوان base استفاده کنید و یک vhost جدا برای هر مسیر بسازید.

## راه‌حل

از `src/lab/nginx.conf` فعلی استفاده کنید — همان سه location را دارد. تست: `bash src/lab/test.sh`.
