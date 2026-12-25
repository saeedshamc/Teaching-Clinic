# پروژه: Scheduler Mastery

- `cronexpr.py` را با تست‌ها verify کنید
- در ef-vm یک cron job واقعی بسازید و اجرا را verify کنید
- یک systemd timer بسازید که هر ۵ دقیقه یک فایل به /tmp بنویسد
- `crontab-samples.txt` را با ۳ job واقعی برای خودتان customize کنید

## معیار موفقیت
- pytest سبز
- cron job در syslog دیده شود
- `systemctl list-timers` تایمر شما را نشان دهد
