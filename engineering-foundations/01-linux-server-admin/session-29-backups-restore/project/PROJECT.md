# پروژه: Backup Strategy برای VPS

- یک دایرکتوری داده بسازید (مثلاً سایت استاتیک)
- backup.sh را با RETENTION_DAYS=7 اجرا کنید
- cron entry برای اجرای روزانه بنویسید
- verify-backup.sh را روی آخرین snapshot اجرا کنید
- یک "off-site" کپی (دایرکتوری دوم یا tar دانلود) ایجاد کنید

## معیار موفقیت
- snapshot ساخته و verify شد
- cron در crontab ثبت شد
- restore واقعی تست شد
