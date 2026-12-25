# پروژه: Hardened Service

- `hardened.service` را در ef-vm نصب و `systemd-analyze security` را اجرا کنید
- `analyze_unit.py` را برای unit خودتان اجرا و score بگیرید
- یک service واقعی (مثلاً nginx یا یک script) را harden کنید
- گزارش: exposure level قبل/بعد

## معیار موفقیت
- analyze_unit.py و systemd-analyze security هر دو اجرا شوند
- حداقل ۱۰ hardening directive فعال باشد
- سرویس بعد از hardening کار کند
