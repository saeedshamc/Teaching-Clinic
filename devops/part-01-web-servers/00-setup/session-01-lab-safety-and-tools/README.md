# جلسهٔ ۱ — امنیت لاب و ابزارها

## اهداف

- فهمیدن مدل لاب: همه‌چیز در container/VM ایزوله.
- نصب و verify ابزارهای لازم: Git، Docker، WSL2 (در صورت Windows).
- قوانین امنیتی: هرگز expose به اینترنت عمومی، فقط certهای test/self-signed.

## پیش‌نیاز

ندارد — این جلسه از صفر شروع می‌کند.

## مدت

۱ ساعت

## تئوری

### مدل لاب امن

```
┌─────────────────────────────────┐
│  Host (Windows/Linux/macOS)     │
│  ┌───────────────────────────┐  │
│  │  Docker / VM / WSL2       │  │
│  │  ┌─────────────────────┐  │  │
│  │  │  nginx/apache/…     │  │  │
│  │  │  (localhost only)   │  │  │
│  │  └─────────────────────┘  │  │
│  └───────────────────────────┘  │
│  port forward: 127.0.0.1 only   │
└─────────────────────────────────┘
```

قوانین:
- هیچ کانتینری پورت را روی `0.0.0.0` عمومی expose نکند مگر برای لاب محلی — همیشه `127.0.0.1:PORT:PORT`.
- certificateهای واقعی (Let's Encrypt) فقط برای دامنه‌های تحت کنترل خودتان.
- لاب‌ها هرگز credential واقعی نداشته باشند — همه‌چیز throwaway.

### ابزارهای این دوره

| ابزار | کاربرد |
|---|---|
| Docker / Docker Compose | اجرای nginx/apache/caddy/tomcat در لاب |
| curl | تست HTTP — `-v`، `-H`، `--resolve`، `-k` |
| openssl | ساخت/verify سرتیفیکیت، `s_client` |
| mkcert | CA محلی برای HTTPS بدون warning |
| jq | پارس JSON (Caddy admin API، metrics) |
| wrk / k6 / hey | load testing |
| testssl.sh | اسکن TLS |
| Git | version control کانفیگ‌ها |

## لاب

`src/check-env.sh` — اسکریپتی که نسخهٔ همهٔ ابزارها را چک می‌کند و یک کانتینر nginx را بالا می‌آورد و با curl تست می‌کند.

```bash
cd src && ./check-env.sh
```

خروجی مورد انتظار: همهٔ ابزارها FOUND + `hello from nginx` + HTTP 200.

## اشتباهات رایج

- ❌ پورت را بدون `127.0.0.1` publish کردن → در دسترس شبکه.
- ❌ استفاده از cert واقعی برای `example.test` → شکست ACME یا هشدار.
- ❌ فرض کردن Docker daemon همیشه بالاست → اول `docker info`.

## Production checklist

- [ ] Docker daemon در حال اجراست
- [ ] همهٔ publishها `127.0.0.1:` هستند
- [ ] هیچ secret واقعی در repo نیست
- [ ] git config تنظیم شده

## جمع‌بندی

- لاب = container/VM ایزوله + localhost-only.
- ابزارها: docker, curl, openssl, mkcert, jq, wrk.
- امنیت از جلسهٔ اول.

## جلسهٔ بعد

جلسهٔ ۲ — lab-environments: ساخت محیط‌های Linux و Windows و ترفندهای DNS محلی.

## لینک‌ها

- `Docker/` — دورهٔ Docker در همین repo
- `engineering-foundations/` — مبانی Linux/security
