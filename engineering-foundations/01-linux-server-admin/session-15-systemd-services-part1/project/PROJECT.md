# پروژه: Systemd Service Author

- `validate_unit.py` را با تست‌های بیشتر گسترش دهید
- `ef-heartbeat.service` را در ef-vm نصب و verify کنید
- یک unit واقعی برای یک script خودتان بنویسید (مثلاً log-cleaner)
- `systemctl cat`، `status`، `journalctl -u` را مستند کنید

## معیار موفقیت
- pytest سبز
- سرویس در ef-vm start/stop شود و لاگ journal داشته باشد
- unit file معتبر (validate_unit.py → UNIT OK)
