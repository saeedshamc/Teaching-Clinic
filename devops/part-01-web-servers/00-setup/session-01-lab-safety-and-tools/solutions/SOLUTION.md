# راه‌حل تمرین‌های جلسهٔ ۱

## ۱. چک‌لیست
خروجی `check-env.sh` را ببینید — ابزارهای ضروری: git، docker، curl، openssl، jq.

## ۲. Loopback
`127.0.0.1:8080:80` فقط از خود ماشین در دسترس است؛ بدون آن، Docker روی همهٔ interfaceها bind می‌کند و سرویس روی شبکه/LAN دیده می‌شود.

## ۳. Docker daemon
- Windows: Docker Desktop را اجرا کنید و منتظر بمائید تا whale icon ثابت شود.
- Linux: `sudo systemctl start docker` یا `sudo service docker start`.
- سپس `docker info` برای verify.

## ۴. Safety review
```bash
docker run -d -p 80:80 nginx:alpine
```
- `-p 80:80` روی `0.0.0.0` bind می‌شود → پورت ۸۰ روی همهٔ interfaceها باز است.
- در لاب باید `127.0.0.1:8080:80` باشد.
- همچنین پورت ۸۰ ممکن است با سرویس سیستم conflict کند.

## ۵. lab policy
```yaml
# docker-compose.yml
services:
  site-a:
    image: nginx:alpine
    ports: ["127.0.0.1:18081:80"]
  site-b:
    image: nginx:alpine
    ports: ["127.0.0.1:18082:80"]
```
قوانین: فقط `127.0.0.1:`، بدون secret واقعی، همهٔ فایل‌ها version-controlled به‌جز cert/key.
