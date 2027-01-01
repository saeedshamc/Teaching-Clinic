# تمرین‌های جلسهٔ ۲۰

## آسان

### ۱. WebSocket handshake
چرا برای WebSocket به `proxy_http_version 1.1` نیاز است در حالی که HTTP/1.0 برای request عادی کافی بود؟

### ۲. Upgrade headers
کدام دو header باید به backend پاس شوند تا WS upgrade کار کند؟ مقدار `Connection` چرا دقیقاً `"upgrade"` است؟

## متوسط

### ۳. buffering
یک endpoint که هر ثانیه یک JSON line می‌فرستد (شبیه SSE) را با `proxy_buffering on` و `off` تست کنید. در هر حالت `curl -N` چه رفتاری می‌بیند؟

### ۴. timeouts
چرا `proxy_read_timeout 60s` پیش‌فرض برای WebSocket مشکل‌ساز است؟ چه مقداری مناسب است و چه ریسکی دارد؟

## سخت

### ۵. gRPC
`grpc_pass grpc://backend:50051;` را در یک `location /` اضافه کنید و با `nginx -t` بررسی کنید. چرا تست runtime بدون backend واقعی h2c ممکن نیست؟ برای تست واقعی به چه چیزی نیاز است؟

### ۶. request buffering
یک upload endpoint با فایل ۱۰۰MB بسازید. با `proxy_request_buffering on` و `off` تفاوت مصرف memory و latency را توضیح دهید. چه زمانی `off` خطرناک است؟
