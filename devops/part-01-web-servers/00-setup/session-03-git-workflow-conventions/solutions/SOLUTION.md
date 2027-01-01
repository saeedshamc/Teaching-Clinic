# راه‌حل تمرین‌های جلسهٔ ۳

## ۱. gitignore
```gitignore
*.key
*.pem
.env
certs/live/
```
(در لاب کامل: `*.pem`, `*.key`, `certs/`)

## ۲. git config
```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --list | grep user
```

## ۳. cert hygiene
`certs/live/` معمولاً شامل `privkey.pem` هم هست — پوشه را کامل ignore می‌کنیم چون مرز cert/key مشخص نیست و قاعدهٔ ساده‌تر امن‌تر است. در production می‌توان فقط `*.key` را ignore کرد ولی تیم باید داشته باشد.

## ۴. review before commit
`git diff --cached` تغییرات stage‌شده را نشان می‌دهد — آخرین فرصت برای دیدن secret یا فایل اشتباه قبل از ثبت در history (که پاک کردنش سخت است).

## ۵. lab template
ساختار `src/lab/solutions/project` در هر session همین الگو را دنبال می‌کند؛ `.gitignore` ریشهٔ devops باید شامل `*.key`, `*.pem`, `*.p12`, `.env` باشد.
