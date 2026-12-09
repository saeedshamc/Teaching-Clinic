# جلسه ۳ — Git و GitHub

## اهداف یادگیری
- نصب و تنظیم Git
- `git config` برای user.name و user.email
- ساخت ریپازیتوری محلی و اتصال به GitHub
- `.gitignore` مناسب برای پروژه Electron
- اولین commit و push
- SSH در برابر Token/HTTPS

## پیش‌نیازها
- جلسه ۲: پروژه Electron ساخته شده

## مدت زمان پیشنهادی
۴۵–۶۰ دقیقه

## نصب Git

- **Windows**: https://git-scm.com/download/win — در نصب، گزینه "Git from the command line" را انتخاب کنید
- **macOS**: `xcode-select --install` یا https://git-scm.com/download/mac
- **Linux**: `sudo apt install git` / `sudo dnf install git`

تست:

```bash
git --version
```

## تنظیم Git

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

> مهم: `user.email` باید همان ایمیلی باشد که در GitHub حساب دارید، وگرنه commit ها به حساب شما لینک نمی‌شوند.

## ساخت ریپازیتوری

```bash
mkdir my-electron-app && cd my-electron-app
# فایل‌های پروژه را اینجا کپی کنید
git init
git add .
git commit -m "Initial commit"
```

## `.gitignore` برای Electron

این فایل را در ریشه پروژه بسازید — `src/.gitignore.example` را به `.gitignore` کپی کنید:

```gitignore
node_modules/
dist/
out/
out-*-
*.log
.DS_Store
Thumbs.db
.env
.env.local
```

| مورد | چرا ignore می‌شود |
|---|---|
| `node_modules/` | صدها مگابایت وابستگی — با `npm install` بازسازی می‌شود |
| `dist/`, `out/` | خروجی build — باید reproducible باشد |
| `.env` | secrets — هرگز commit نشود |
| `.DS_Store`, `Thumbs.db` | فایل‌های سیستم‌عامل |

## اتصال به GitHub

### روش SSH (توصیه‌شده)

```bash
ssh-keygen -t ed25519 -C "you@example.com"
# کلید عمومی را کپی کنید:
cat ~/.ssh/id_ed25519.pub
```

در GitHub: Settings → SSH and GPG keys → New SSH key → paste.

```bash
ssh -T git@github.com   # تست: "Hi username!"
```

### روش HTTPS + Token

GitHub دیگر رمز عبور را برای git قبول نمی‌کند؛ باید Personal Access Token بسازید:
GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token با اسکوپ `repo`.

```bash
git remote add origin git@github.com:USERNAME/REPO.git   # SSH
git push -u origin main                                  # یا master
```

## Conventional Commits

از این الگو در کل دوره استفاده می‌کنیم:

```
type(scope): description

feat(electron/setup): add session 01 electron intro
fix(renderer): resolve white screen on load
docs: update README
```

| type | کاربرد |
|---|---|
| `feat` | قابلیت جدید |
| `fix` | رفع باگ |
| `docs` | تغییر مستندات |
| `chore` | کارهای متفرقه (deps، config) |
| `refactor` | بازنویسی بدون تغییر رفتار |

## چک‌لیست اولین پروژه

- [ ] `git init` اجرا شد
- [ ] `.gitignore` ساخته شد و `node_modules` در آن است
- [ ] `git status` را چک کنید — فایل‌های اشتباه stage نشده باشند
- [ ] اولین commit انجام شد
- [ ] remote به GitHub متصل شد
- [ ] `git push` موفق بود

## جمع‌بندی

- Git برای version control و GitHub برای هاستینگ
- `.gitignore` از commit شدن `node_modules` و secrets جلوگیری می‌کند
- SSH برای احراز هویت امن‌تر از HTTPS+Token است
- Conventional Commits برای تاریخچه تمیز
- جلسه بعد: JavaScript مدرن
