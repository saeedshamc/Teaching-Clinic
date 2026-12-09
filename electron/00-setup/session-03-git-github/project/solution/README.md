# پاسخ پروژه جلسه ۳

## مراحل

```bash
cd your-project

# ۱. .gitignore
cat > .gitignore << 'EOF'
node_modules/
dist/
out/
*.log
.DS_Store
.env
EOF

# ۲. init
git init
git add .

# ۳. بررسی
git status
# باید فقط فایل‌های پروژه را نشان دهد، نه node_modules

# ۴. commit
git commit -m "feat: initial commit"

# ۵. (اختیاری) GitHub
git remote add origin git@github.com:USERNAME/REPO.git
git push -u origin main
```

## نکات
- اگر `git status` فایل‌های `node_modules` را نشان داد، `.gitignore` را چک کنید
- اگر `.env` stage شد، `git rm --cached .env` و دوباره commit کنید
