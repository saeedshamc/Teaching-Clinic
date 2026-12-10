# تمرین‌های جلسه ۸۷

## آسان
1. `npm run server` را اجرا کنید و `curl http://localhost:3000/latest.yml` را تست کنید.
2. `updates/latest.yml` را با version جدید به‌روزرسانی کنید.

## متوسط
3. `publish-update.js` را برای upload به S3 یا remote server گسترش دهید.
4. `beta` channel اضافه کنید (`updates/beta/latest.yml`).

## سخت
5. Rate limiting به update server اضافه کنید.
6. `sha512` verification در client اضافه کنید.
