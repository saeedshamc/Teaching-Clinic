# راه‌حل تمرین‌های جلسهٔ ۶

## ۱. handshake
```bash
docker compose exec net tcpdump -i any -nn port 80 -c 10
# SYN → SYN-ACK → ACK را می‌بینید
```

## ۲. port check
```bash
docker compose exec net ss -tlnp
# LISTEN روی :80 داخل container
```

## ۳. keep-alive proof
`curl -v URL1 URL2` → فقط یک `Connected to` → TCP handshake یک‌بار، دو HTTP request روی همان connection.

## ۴. socket states
- `syn-sent` — SYN ارسال شده، منتظر SYN-ACK.
- `time-wait` — connection در حال بسته شدن تمیز (۲MSL).
- `established` — داده تبادل می‌شود.
- `close-wait` — peer بسته را اعلام کرده، ما هنوز نخوانده‌ایم.

## ۵. timeout tuning
```nginx
keepalive_timeout 5;
```
بعد از ۵ ثانیه idle، connection بسته می‌شود — `ss` آن را در `time-wait` نشان می‌دهد.
