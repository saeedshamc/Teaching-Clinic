# راه‌حل تمرین‌های جلسهٔ ۱۴

## ۱. master vs worker
master: config می‌خواند، signal می‌گیرد، worker spawn می‌کند. worker: request سرو می‌کند. workerها user `nginx` هستند چون compromised شدنشان کمتر damage می‌زند.

## ۲. signals
reload (HUP): config جدید + workerهای جدید، قدیمی‌ها connectionهایشان را تمام می‌کنند. quit (QUIT): shutdown سریع. stop (TERM? actually fast): فوری.

## ۳. worker_processes
۸ (auto) — هر worker یک core را اشباع می‌کند. بیشتر = context switching overhead.

## ۴. reload mechanics
master config جدید می‌خواند، workerهای جدید spawn می‌کند، به قدیمی‌ها signal می‌دهد connectionهای باز را تمام کنند و exit — connectionهای establish‌شده drop نمی‌شوند.

## ۵. connection capacity
`worker_connections 512` پیش‌فرض است — با `worker_connections 50` و ۱۰۰ parallel request، error log می‌گوید `worker_connections are not enough`.
