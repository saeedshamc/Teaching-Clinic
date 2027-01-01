# تمرین‌های جلسهٔ ۳

## آسان

### ۱. gitignore
این فایل‌ها را در `.gitignore` بگذارید: `server.key`، `fullchain.pem`، `.env`، `certs/live/`

### ۲. git config
`git config --global user.name` و `user.email` را تنظیم و `git config --list` را ببینید.

## متوسط

### ۳. cert hygiene
چرا `certs/live/` را کامل ignore می‌کنیم حتی اگر cert public باشد؟

### ۴. review before commit
`git diff --cached` چه کاری انجام می‌دهد و چرا قبل از commit مهم است؟

## سخت

### ۵. lab template
یک template repo بسازید: `src/` برای کانفیگ، `lab/` برای compose، `certs/` ignored، `.gitignore` کامل، `README-LAB.md`.
