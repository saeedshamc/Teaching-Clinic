# جلسهٔ ۱۲ — مدل‌های Process و Concurrency

## اهداف

- مدل‌های چندپردازشی/چندنخی وب‌سرورها: prefork، threaded، event-driven، worker pool.
- nginx event loop و Apache MPMها.
- C10k problem و چرا async مهم است.
- trade-off: latency، memory، CPU.

## پیش‌نیاز

جلسهٔ ۶ (sockets)، ۹

## مدت

۲ ساعت

## تئوری

### مدل‌ها

```
Prefork (Apache قدیمی):
  parent → N child processes، هر کدام single-threaded، هر کدام listen
  → محدودیت: process per connection، memory بالا

Threaded (Apache worker/event MPM):
  process → N threads، هر thread یک connection
  → بهتر، ولی thread overhead + context switching

Event-driven (nginx, Node):
  چند worker process، هر کدام event loop غیرمسدودکننده
  → یک thread هزاران connection همزمان (epoll/kqueue/IOCP)
  → کمترین memory، بهترین throughput

Worker pool (Tomcat, PHP-FPM):
  N process/thread آماده که request می‌گیرند
  → برای app serverها که CPU-bound logic دارند
```

### چرا nginx event-driven سریع است؟

- I/O-bound workload (static files، proxy) → نیازی به thread per connection نیست.
- epoll: kernel می‌گوید کدام socket آماده است → nginx فقط همان را سرو می‌کند.
- `worker_processes = CPU cores`، `worker_connections = 512–8192`.

### C10k

۱۰٬۰۰۰ connection همزمان — با thread per connection شدنی نیست (هر thread ~MB stack). Event loop حلش می‌کند.

### Apache MPMها

| MPM | مدل | کاربرد |
|---|---|---|
| prefork | process per connection | PHP با mod_php قدیمی |
| worker | thread per connection | عمومی |
| event | event-driven + keep-alive | modern default |

## لاب

`src/models-lab.js` — سه server واقعی روی localhost:
1. **serial** — یک connection در هر لحظه (blocking)
2. **threaded** — thread per connection
3. **event** — nginx container یا Node async

۵ request موازی با sleep می‌فرستد و زمان کل را مقایسه می‌کند.

```bash
cd src && node models-lab.js
```

## اشتباهات رایج

- ❌ فرض «process بیشتر = سریع‌تر» → context switching overhead.
- ❌ `worker_processes` را روی یک core زیاد بگذارید.
- ❌ blocking I/O در event loop → کل سرور قفل می‌شود.
- ❌ thread per connection برای WebSocket/SSE → resource leak.

## Production checklist

- [ ] `worker_processes` ≈ CPU cores
- [ ] `worker_connections` متناسب با fd limits
- [ ] event-driven برای I/O-bound؛ worker pool برای CPU-bound app
- [ ] monitor `active connections` (stub_status)

## جمع‌بندی

- I/O-bound → event loop (nginx). CPU-bound → worker pool (Tomcat, FPM).
- thread per connection در مقیاس بالا کار نمی‌کند.

## جلسهٔ بعد

جلسهٔ ۱۳ — Static و Dynamic Content (پایان فاز ۱).

## لینک‌ها

- جلسهٔ ۹ — proxies-and-load-balancing
- جلسهٔ ۱۰ — cgi-and-fastcgi
- جلسهٔ ۵۲ — apache-mpms (پیاده‌سازی عمیق در فاز ۴)
- جلسهٔ ۹۲ — tomcat-architecture (worker pools در فاز ۷)
