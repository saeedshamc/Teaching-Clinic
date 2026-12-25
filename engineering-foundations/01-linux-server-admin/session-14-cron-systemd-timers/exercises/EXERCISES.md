# تمرین‌های جلسهٔ ۱۴

## آسان
۱. `pytest test_cronexpr.py` را اجرا کنید.
۲. `timer-lab.sh` را داخل ef-vm اجرا و `systemctl list-timers` را ببینید.

## متوسط
۳. با `cronexpr.py`-next_run، زمان بعدی اجرای `0 9 * * mon-fri` را حساب کنید.
۴. `crontab -e` را باز کنید و یک job ساده (echo به فایل) اضافه کنید — بعد `/var/log/syslog` یا `grep CRON` را چک کنید.

## سخت
۵. timer/service pair را در ef-vm نصب کنید: `systemctl --user` یا system level — verify کنید اجرا می‌شود.
۶. `cronexpr.py` را گسترش دهید تا `@daily`/`@hourly`/`@reboot` shortcuts را هم پشتیبانی کند.
