# راه‌حل تمرین‌های جلسهٔ ۱۲

## ۱. مقایسه
| مدل | connection | memory | throughput |
|---|---|---|---|
| prefork | process | بالا | پایین |
| threaded | thread | متوسط | متوسط |
| event-driven | epoll | کم | بالا |
| worker pool | pool | متوسط | برای CPU-bound |

## ۲. worker_processes
هر worker یک CPU core را اشباع می‌کند — بیشتر از cores فقط context switching اضافه می‌کند.

## ۳. epoll
kernel event notification — nginx در حلقه `epoll_wait` می‌ماند و فقط socketهای ready را سرو می‌کند؛ نیازی به poll همه نیست.

## ۴. blocking
یک worker کل event loop قفل می‌شود → همهٔ connectionهای آن worker hang تا call برگردد. قانون: در event loop هرگز blocking I/O نکنید.

## ۵. load test
`wrk -t4 -c100 -d10s http://nginx/` — RPS بالا و latency پایین برای static. backend Python با sleep → RPS پایین.
