# تمرین‌های جلسهٔ ۱۴

## آسان

### ۱. master vs worker
master و worker چه کار می‌کنند؟ چرا workerها root نیستند؟

### ۲. signals
`nginx -s reload` و `nginx -s quit` چه فرقی دارند؟

## متوسط

### ۳. worker_processes
روی یک ماشین ۸-core، `worker_processes` را روی چه عددی می‌گذارید و چرا؟

### ۴. reload mechanics
هنگام reload، workerهای قدیمی چه می‌شوند؟ چرا connectionها drop نمی‌شوند؟

## سخت

### ۵. connection capacity
با `ss` یا `stub_status` ببینید یک worker چند connection همزمان نگه می‌دارد — `worker_connections` را کم کنید و دوباره تست کنید.
