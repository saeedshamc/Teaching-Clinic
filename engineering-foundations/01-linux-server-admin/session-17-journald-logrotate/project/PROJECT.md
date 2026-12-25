# پروژه: Logging Strategy

- `journal_parse.py` را با تست‌های بیشتر گسترش دهید
- در ef-vm یک logrotate config واقعی برای یک app بسازید
- `journalctl` filters را روی سرویس‌های مختلف تست کنید
- گزارش: disk usage journal، بزرگ‌ترین لاگ‌ها، rotation policy پیشنهادی

## معیار موفقیت
- pytest سبز
- logrotate -d بدون error
- journalctl --disk-usage عدد بدهد
