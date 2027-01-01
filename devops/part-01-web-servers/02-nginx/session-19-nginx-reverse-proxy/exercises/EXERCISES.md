# تمرین‌های جلسهٔ ۱۹

## آسان

### ۱. proxy_pass mapping
`proxy_pass http://backend/` و `proxy_pass http://backend` چه فرقی در URI mapping دارند؟

### ۲. headers
کدام headerها برای reverse proxy ضروری‌اند و چرا؟

## متوسط

### ۳. timeout
`proxy_read_timeout` چه زمانی 504 می‌دهد؟ چه زمانی باید آن را افزایش داد؟

### ۴. buffering
`proxy_buffering off` چه زمانی لازم است؟

## سخت

### ۵. upstream vs direct
چرا `upstream` block بهتر از `proxy_pass http://backend:8080` مستقیم است؟
