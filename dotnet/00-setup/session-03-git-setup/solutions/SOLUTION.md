# پاسخ تمرین‌های جلسه ۳

## آسان
1. `mkdir demo && cd demo && git init && echo "test" > a.txt && git add . && git commit -m "init"`
2. فایل `.gitignore` با محتوای جلسه را در root بگذارید؛ `git status` باید bin/obj را نشان ندهد.
3. در GitHub → New repository → بدون README → `git remote add origin ... && git push -u origin main`

## متوسط
4. `git checkout -b feature/x` → تغییرات → `git commit` → `git checkout main` → `git merge feature/x`
5. `git log --oneline --graph --all` — هر کامیت یک خط با هش کوتاه؛ گراف شاخه‌ها را نشان می‌دهد.

## سخت
6. `git checkout main && git pull` → `git checkout feature/a && git rebase main` → conflict‌ها را حل کنید → `git rebase --continue` → برای فیچر دوم تکرار.
