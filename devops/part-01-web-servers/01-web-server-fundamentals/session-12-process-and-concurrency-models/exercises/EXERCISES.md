# تمرین‌های جلسهٔ ۱۲

## آسان

### ۱. مدل‌ها
prefork، threaded، event-driven، worker pool را در یک جدول مقایسه کنید.

### ۲. worker_processes
چرا `worker_processes` ≈ تعداد CPU cores است نه بیشتر؟

## متوسط

### ۳. epoll
`ss -s` یا `/proc/net/sockstat` را ببینید — kernel چطور به nginx می‌گوید کدام socket آماده است؟

### ۴. blocking در event loop
یک setTimeout/blocking call در nginx Lua/OpenResty بگذارید — چه اتفاقی می‌افتد؟

## سخت

### ۵. load test
با `wrk` یا `oha` به nginx و به backend Python بزنید — RPS و latency را مقایسه کنید.
