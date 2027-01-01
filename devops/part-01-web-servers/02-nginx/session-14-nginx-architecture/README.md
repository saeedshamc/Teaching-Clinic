# جلسهٔ ۱۴ — معماری Nginx: Master/Worker و Event Loop

## اهداف یادگیری

- مدل master/worker در nginx و چرا این‌طور طراحی شده.
- event loop و epoll — چگونه یک worker هزاران connection را مدیریت می‌کند.
- `worker_processes`، `worker_connections`، `worker_rlimit_nofile`.
- SIGQUIT/SIGTERM/SIGHUP/reload و zero-downtime.
- تفاوت nginx با Apache در سطح معماری.

## پیش‌نیاز

جلسهٔ ۱۰ (concurrency models)، ۱۳

## مدت پیشنهادی

۲ ساعت

## تئوری

### معماری master/worker

```
        master process (root)
        │  manage config, signals, spawning
        ├── worker process 1 (nginx user) ── event loop ── thousands of connections
        ├── worker process 2
        ├── worker process 3
        └── ... (worker_processes = auto → CPU cores)
```

- **master**: می‌خواند config، signal می‌گیرد، workerها را spawn/reload می‌کند. request سرو نمی‌کند.
- **worker**: requestها را سرو می‌کند — event-driven، non-blocking.

### چرا این طراحی؟

- **جداسازی امتیاز**: workerها به‌عنوان user غیر-root (`nginx`) اجرا می‌شوند؛ master برای bind به port 80/443 نیاز به root دارد اما فقط در startup.
- **zero-downtime reload**: `nginx -s reload` → master config جدید می‌خواند → workerهای جدید spawn → workerهای قدیمی connectionهای باز را تمام می‌کنند و می‌میرند.
- **crash isolation**: اگر یک worker crash کند، master دیگری را جایگزین می‌کند.

### Event loop

هر worker یک event loop دارد:

```
loop {
    events = epoll_wait(timers, events)   // kernel می‌گوید چه چیزی ready است
    for each ready event:
        if (readable)  → read request → process → queue response
        if (writable)  → flush response buffer
        if (timer)     → handle timeout (keepalive, proxy_read_timeout...)
}
```

هیچ thread per connection نیست — یک thread، هزاران socket.

### تنظیمات کلیدی

| Directive | پیش‌فرض | معنی |
|---|---|---|
| `worker_processes` | auto (= CPU cores) | تعداد worker |
| `worker_connections` | 512 | connection همزمان per worker |
| `worker_rlimit_nofile` | — | حد fd برای worker |
| `use epoll` | auto | event mechanism (Linux) |

### Signals

| Signal | اثر |
|---|---|
| `nginx -s reload` (HUP) | reload config، zero-downtime |
| `nginx -s stop` (QUIT) | graceful shutdown |
| `nginx -s quit` | quick shutdown |
| `nginx -s reopen` (USR1) | reopen log files (logrotate) |
| `nginx -s upgrade` (USR2) | binary upgrade بدون downtime |

## لاب

`src/lab/` — nginx container + script که:
- `ps` داخل container → master + N worker نشان می‌دهد
- `worker_processes` را تغییر می‌دهد و worker count را verify می‌کند
- `nginx -s reload` در حین request → هیچ request fail نمی‌شود

```bash
cd src/lab && docker compose up -d && ./test.sh
```

## چه چیزهایی اشتباه پیش می‌رود

- ❌ `worker_processes 1` روی multi-core → فقط یک core استفاده می‌شود.
- ❌ `worker_processes` خیلی زیاد → context switching overhead، memory.
- ❌ `worker_connections` کم → `worker_connections are not enough` در error log.
- ❌ reload مکرر → workerهای قدیمی انباشته می‌شوند اگر connection باز بمانند.

## Production checklist

- [ ] `worker_processes auto` (یا تعداد cores)
- [ ] `worker_connections` ≥ peak concurrent connections
- [ ] `worker_rlimit_nofile` ≥ worker_connections + buffers
- [ ] `use epoll` صریح روی Linux
- [ ] user `nginx` غیر-root برای worker
- [ ] logrotate با `nginx -s reopen`

## جمع‌بندی

- master مدیریت می‌کند، workerها سرو می‌کنند.
- event loop + epoll = concurrency بالا با memory کم.
- reload = zero-downtime اگر config valid باشد.

## جلسهٔ بعد

جلسهٔ ۱۵ — نصب nginx از repository رسمی و از source.

## لینک‌ها

- جلسهٔ ۱۰ — concurrency-models
- جلسهٔ ۱۵ — nginx-installation
- جلسهٔ ۳۴ — nginx-performance-tuning (fاز ۲، tuning عمیق)
