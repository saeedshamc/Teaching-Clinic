# تمرین‌های جلسه ۳

## آسان
1. `git config --global user.name` و `user.email` را تنظیم و با `git config --list` تأیید کنید.
2. `.gitignore` را طوری ویرایش کنید که `*.tmp` هم نادیده گرفته شود.

## متوسط
3. در پوشه `src/` یک ریپوی git بسازید، `node_modules/` بسازید (مثلاً `mkdir node_modules`)، و تأیید کنید که stage نمی‌شود.
4. دو commit جدا با پیام‌های Conventional Commits بسازید.

## سخت
5. یک branch به نام `feature/titlebar` بسازید، یک تغییر commit کنید، و با `git merge` به main برگردانید.
6. `.env.example` بسازید که کلیدها را بدون مقدار واقعی نشان دهد و `.env` را gitignore کنید.
