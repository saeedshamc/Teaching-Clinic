# جلسهٔ ۳ — Git workflow و قراردادهای پروژه

## اهداف

- `git config user.name` / `user.email` و اتصال به GitHub.
- `.gitignore` مناسب برای پروژه‌های کانفیگ‌محور.
- قرارداد ذخیرهٔ cert، key، lab fileها — هیچ‌کدام commit نمی‌شوند.

## پیش‌نیاز

جلسهٔ ۲

## مدت

۱ ساعت

## تئوری

### Git setup

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
# SSH: ssh-keygen -t ed25519 → add to GitHub
# یا token: gh auth login
```

### .gitignore برای وب‌سرورها

```gitignore
# هرگز commit نشود:
*.pem
*.key
*.crt          # (بعضی crtها public هستند — تصمیم تیمی)
*.p12
.env
secrets/
certs/live/    # Let's Encrypt production
certs/archive/ # certهای قدیمی
*.log
node_modules/
dist/
```

تفاوت `*.crt` و `*.key`: crt معمولاً public است ولی در لاب ما هر دو را ignore می‌کنیم تا قاعده ساده بماند — در production فقط `*.key` و `*.pem` حاوی private key حساس‌اند.

### قرارداد lab fileها

```
src/           # کانفیگ‌های قابل commit (nginx.conf, Caddyfile, web.config)
lab/           # docker-compose، اسکریپت‌های تست — قابل commit
certs/         # git-ignored — generate locally
solutions/     # راه‌حل تمرین‌ها — قابل commit
```

### چک‌کردن قبل از commit

```bash
git status                 # همه‌چیز را ببین
git diff --cached          # staged را review کن
git log --onippets         # تاریخچه
# هرگز: git add -A کورکورانه — اول ببین چه چیزی stage می‌شود
```

## لاب

`src/setup-lab.sh` — اسکریپتی که:
1. `.gitignore` را در یک دایرکتوری جدید می‌سازد
2. یک self-signed cert تولید می‌کند در `certs/`
3. `git status` نشان می‌دهد cert stage نمی‌شود
4. `openssl x509` cert را verify می‌کند

```bash
cd src && ./setup-lab.sh
```

## اشتباهات رایج

- ❌ `git add .` بدون چک → commit شدن `.env` یا key.
- ❌ commit کردن `fullchain.pem` production — خود cert اشکال ندارد ولی با keypair اشتباه فاجعه است.
- ❌ فراموش کردن `.gitignore` قبل از اولین commit.

## Production checklist

- [ ] `git config user.name/email` تنظیم
- [ ] `.gitignore` شامل `*.key`, `*.pem`, `.env`
- [ ] `git status` قبل از هر commit بررسی می‌شود
- [ ] commit messageها Conventional style

## جمع‌بندی

- `.gitignore` = اولین خط دفاع.
- cert/key هرگز commit نمی‌شوند — generate locally.
- review قبل از commit.

## جلسهٔ بعد

پایان فاز ۱ — جلسهٔ ۴ شروع fundamentals: HTTP protocol deep.

## لینک‌ها

- `Git/` — دورهٔ Git در همین repo
- جلسه‌های ۱–۲ — lab setup
