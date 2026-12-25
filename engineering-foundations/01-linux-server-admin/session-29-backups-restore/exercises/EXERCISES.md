# تمرین‌های جلسهٔ ۲۹

## آسان
۱. `cd src && bash test_backup.sh` را اجرا کنید.
۲. یک snapshot دستی با tar بسازید و verify-backup.sh را روی آن اجرا کنید.

## متوسط
۳. `RETENTION_DAYS=1` بگذارید و prune را تست کنید (فایل قدیمی‌تر از ۱ روز بسازید).
۴. cron entry برای backup.sh بنویسید.

## سخت
۵. restic یا borg را نصب و یک backup encrypted بسازید.
۶. backup را به "off-site" (دایرکتوری دیگر یا SSH به localhost) انتقال دهید و verify کنید.
