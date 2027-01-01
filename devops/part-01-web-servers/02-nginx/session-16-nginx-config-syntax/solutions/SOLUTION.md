# راه‌حل تمرین‌های جلسهٔ ۱۶

## ۱. contexts
`upstream`, `map`, `log_format` فقط در http. `listen`, `server_name` در server. `proxy_pass`, `root`, `try_files` در location/server.

## ۲. nginx -t
بدون آن، reload با config خراب می‌تواند workerها را بکشد یا سایت را down کند.

## ۳. inheritance
`add_header` در location **همهٔ** add_headerهای parent را پاک می‌کند — باید دوباره تعریف شوند. این رفتار nginx است نه bug.

## ۴. include order
الفبایی — `00-default.conf` قبل از `zz-custom.conf`. برای override باید نام‌گذاری را بدانید.

## ۵. merge vs override
merge: `access_log` (چند log می‌تواند)، `error_log` (چند سطح). override: `add_header` (location پاک می‌کند)، `root`/`index`.
