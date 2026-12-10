# پاسخ تمرین‌ها — جلسه ۳

## آسان
۱. `git init && git add . && git commit -m "init" && git push`
۲. `node_modules/`, `.next/`, `.env*`, `.vercel`, `*.tsbuildinfo`

## متوسط
۳. `DATABASE_URL=`, `API_KEY=`, `NEXT_PUBLIC_APP_URL=` در `.env.example`
۴. `git check-ignore .env.local` — باید exit code 0 برگرداند.

## سخت
۵. (۱) secret را در provider باطل کنید، (۲) secret جدید بسازید، (۳) `.env.local` را آپدیت کنید، (۴) اگر در git history بود، history را پاک کنید یا حداقل rotate کنید (چون clone شده ممکن است).
۶. GitHub Secrets در Settings → Secrets → Actions — در workflow با `${{ secrets.NAME }}` استفاده می‌شود، هرگز در کد کامیت نمی‌شود.
