# راه‌حل تمرین‌های جلسهٔ ۴

## ۱. status codes
```bash
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:18090/status/201  # 201
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:18090/status/301  # 301
```

## ۲. headers
```bash
curl -s -D - http://127.0.0.1:18090/get | head -10
# Content-Type: application/json
```

## ۳. method semantics
GET idempotent است و browser/prefetcher/crawler ممکن است آن را خودکار بزند — اگر GET delete کند، یک prefetch می‌تواند دیتا را پاک کند. DELETE برای actionهای destructive درست است.

## ۴. keep-alive
`curl` به‌صورت پیش‌فرض connection را reuse می‌کند در یک invocation؛ برای دیدن چند request روی یک connection از `curl -v URL1 URL2` استفاده کنید — فقط یک TCP handshake می‌بینید.

## ۵. anatomy
```bash
curl --trace-ascii trace.txt -X POST http://127.0.0.1:18090/post \
  -H 'Content-Type: application/json' -d '{"a":1}'
cat trace.txt | head -30
# request line، headers، empty line، body را byte-level می‌بینید
```
