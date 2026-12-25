# تمرین‌های جلسهٔ ۱۱

## آسان
۱. `sudo-parse.py` را روی sudoers-lab.conf اجرا کنید.
۲. `sudo-lab.sh` را داخل ef-lab اجرا کنید.

## متوسط
۳. یک sudoers entry بنویسید که user فقط بتواند `systemctl status` همهٔ سرویس‌ها را ببیند.
۴. `journalctl _COMM=sudo` را بررسی و لاگ‌ها را تفسیر کنید.

## سخت
۵. یک `sudo-audit.sh` بنویسید که userهای NOPASSWD را لیست کند.
۶. sudoers را طوری تنظیم کنید که یک command خاص (مثلاً `rm -rf /`) همیشه deny شود.
