# راه‌حل تمرین‌های جلسهٔ ۱۶

## آسان
```bash
cd src && python -m pytest test_analyze_unit.py -v   # 2 passed
python analyze_unit.py hardened.service              # score: 22
```

## متوسط
در ef-vm:
```bash
systemd-analyze security /etc/systemd/system/myapp.service
# output: → Overall exposure level for ...: 9.6 UNSAFE
# directives with → suggested fixes
```

## سخت
DynamicUser:
```ini
[Service]
DynamicUser=yes
StateDirectory=app
CacheDirectory=app
# user موقت ساخته می‌شود، StateDirectory=/var/lib/app را می‌سازد
```
مزیت: بدون user management، هر restart user جدید. عیب: نمی‌توانید fileهای user-specific را نگه دارید مگر StateDirectory.
