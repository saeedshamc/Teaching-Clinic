# جلسه ۳ — Git و مدیریت نسخه برای .NET

## اهداف یادگیری
- Git را نصب و تنظیم کنید
- `.gitignore` مناسب .NET بسازید
- اولین commit و push به GitHub انجام دهید

## پیش‌نیازها
- جلسه‌های ۱ و ۲

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. نصب Git

```bash
git --version
```

- **Windows:** git-scm.com یا `winget install Git.Git`
- **Linux:** `sudo apt install git`
- **macOS:** `brew install git` یا Xcode CLT

## ۲. تنظیم هویت

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

## ۳. `.gitignore` برای .NET

```gitignore
# Build outputs
bin/
obj/
out/
[Dd]ebug/
[Rr]elease/
x64/
x86/

# IDE
.vs/
.vscode/
.idea/
*.user
*.suo

# NuGet
*.nupkg
packages/

# Secrets
appsettings.*.json
!.env.example
secrets.json
*.pfx
*.snk

# OS
Thumbs.db
.DS_Store
```

**نکتهٔ مهم:** `bin/` و `obj/` هرگز کامیت نشوند — خروجی build هستند. `appsettings.json` می‌تواند کامیت شود ولی `appsettings.Production.json` با secrets نه.

## ۴. اولین ریپو

```bash
git init
git add .
git commit -m "chore: initial commit"
git branch -M main
git remote add origin git@github.com:user/repo.git
git push -u origin main
```

## ۵. ساختار branch

- `main` — production
- `feature/...` — فیچر جدید
- `fix/...` — رفع باگ

## خطاهای رایج
- فایل‌های بزرگ bin/obj کامیت شده → `git rm -r --cached bin obj` و `.gitignore` را چک کنید
- push رد می‌شود → `git pull --rebase` قبل از push
- خطای SSH → کلید عمومی را به GitHub اضافه کنید (Settings → SSH keys)

## جمع‌بندی
- `.gitignore` .NET را همیشه استفاده کنید
- commitهای کوچک و معنادار
- جلسهٔ بعد: شروع مبانی C#
