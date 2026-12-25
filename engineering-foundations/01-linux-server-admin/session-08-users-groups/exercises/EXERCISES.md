# تمرین‌های جلسهٔ ۸

## آسان
۱. `user-inspect.sh` را اجرا و ساختار passwd/group را توضیح دهید.
۲. `user-lab.sh` را داخل ef-lab اجرا کنید.

## متوسط
۳. یک service account با `nologin` بسازید و سعی کنید `su` به آن بزنید.
۴. `chage -l alice` و `passwd -S alice` را بررسی کنید.

## سخت
۵. یک group `sudo`-like با دسترسی محدود بسازید (sudoers در جلسهٔ ۱۱).
۶. اسکریپت `audit-users.sh` بنویسید که userهای بدون password یا با shell=nologin را لیست کند.
