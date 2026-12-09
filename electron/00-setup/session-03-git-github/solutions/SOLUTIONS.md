# پاسخ تمرین‌های جلسه ۳

## آسان

### ۱
```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --list | grep user
```

### ۲
```gitignore
*.tmp
```

## متوسط

### ۳
```bash
cd src
mkdir -p node_modules/some-pkg
git init
git add .
git status    # node_modules نباید در لیست باشد
git commit -m "chore: initial commit"
```

### ۴
```bash
# تغییر ۱
echo "// change 1" >> main.js
git add main.js
git commit -m "feat(app): add comment to main.js"

# تغییر ۲
echo "<!-- change 2 -->" >> index.html
git add index.html
git commit -m "feat(ui): update index.html"
```

## سخت

### ۵
```bash
git checkout -b feature/titlebar
# تغییر titlebar
git add . && git commit -m "feat(ui): custom titlebar"
git checkout main
git merge feature/titlebar
```

### ۶
```bash
# .env.example
API_KEY=
SECRET=

# .gitignore باید شامل .env باشد ولی .env.example نه
```
