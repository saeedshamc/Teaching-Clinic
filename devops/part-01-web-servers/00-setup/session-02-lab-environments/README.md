# جلسهٔ ۲ — ساخت محیط‌های لاب

## اهداف

- محیط Linux برای لاب‌های nginx/apache/caddy/tomcat (Docker یا VM).
- محیط Windows برای ماژول IIS (Windows Server eval یا Windows 10/11).
- ابزارهای سراسری: curl، openssl، mkcert، jq، wrk، k6، testssl.sh.
- ترفندهای DNS محلی: `/etc/hosts`، `curl --resolve`، Docker embedded DNS.

## پیش‌نیاز

جلسهٔ ۱

## مدت

۱.۵ ساعت

## تئوری

### محیط Linux

دو راه:
- **Docker** — سبک‌ترین؛ هر session یک compose دارد.
- **VM** — Multipass/VirtualBox/Vagrant برای چیزهایی که به kernel/systemd نیاز دارند (مثلاً systemd service، SELinux).

### محیط Windows برای IIS

- Windows Server evaluation (VM) یا Windows 10/11 با IIS feature.
- در این محیط توسعه Windows هستیم — IIS sessions با PowerShell/appcmd نوشته و در GitHub Actions `windows-latest` verify می‌شوند.

### DNS محلی — سه روش

```
روش ۱: /etc/hosts (host machine)
  127.0.0.1  app.local

روش ۲: curl --resolve (بدون تغییر سیستم)
  curl --resolve app.local:443:127.0.0.1 https://app.local/

روش ۳: Docker embedded DNS (127.0.0.11)
  داخل شبکهٔ compose، نام سرویس resolve می‌شود:
  curl http://backend:8080   # از داخل container دیگر
```

`--resolve` بهترین است چون سیستم را تغییر نمی‌دهد — در همهٔ لاب‌های TLS استفاده می‌شود.

### ابزارهای لازم

| ابزار | نصب | کاربرد |
|---|---|---|
| curl | پیش‌فرض | تست HTTP |
| openssl | پیش‌فرض | cert، s_client |
| mkcert | `choco install mkcert` / `brew install mkcert` | CA محلی |
| jq | `choco install jq` | JSON parsing |
| wrk | build از source / docker | load test |
| k6 | `choco install k6` | load test مدرن |
| testssl.sh | git clone | TLS scan |

## لاب

`src/lab/` — compose با دو nginx site (`site-a.local` و `site-b.local`) + اسکریپت تست که هر دو را با `curl --resolve` و Docker DNS تست می‌کند.

```bash
cd src/lab && docker compose up -d && ./test.sh
```

## اشتباهات رایج

- ❌ تغییر `/etc/hosts` روی سیستم اصلی بدون نیاز → آلوده کردن محیط.
- ❌ فراموش کردن `--resolve` در تست HTTPS → خطای certificate name mismatch.
- ❌ نصب toolها روی host به‌جای container → وابستگی به سیستم.

## Production checklist

- [ ] Docker daemon بالاست
- [ ] `docker compose version` کار می‌کند
- [ ] curl با `--resolve` تست شده
- [ ] برای IIS: Windows env یا GH Actions windows-latest

## جمع‌بندی

- Linux lab = Docker؛ Windows lab = VM یا GH Actions.
- DNS محلی: hosts، `--resolve`، Docker DNS.
- ابزارها در session مربوطه نصب/verify می‌شوند.

## جلسهٔ بعد

جلسهٔ ۳ — git-workflow-conventions.

## لینک‌ها

- `Docker/` — دورهٔ Docker
- جلسهٔ ۱ — lab-safety-and-tools
