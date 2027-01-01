# تمرین‌های جلسهٔ ۱

## آسان

### ۱. چک‌لیست نصب
`./check-env.sh` را اجرا کنید — کدام ابزارها FOUND و کدام NOT FOUND هستند؟

### ۲. پورت loopback
چرا `-p 127.0.0.1:8080:80` امن‌تر از `-p 8080:80` است؟

## متوسط

### ۳. Docker daemon
اگر `docker info` خطا داد، چه کار می‌کنید؟ (راهنما: Docker Desktop را start کنید)

### ۴. safety review
این دستور را بررسی کنید و مشکلش را پیدا کنید:
```bash
docker run -d -p 80:80 nginx:alpine
```

## سخت

### ۵. lab policy
یک docker-compose.yml بنویسید که دو سرویس nginx روی پورت‌های مختلف با loopback-only اجرا کند و یک `README-LAB.md` با قوانین امنیتی.
