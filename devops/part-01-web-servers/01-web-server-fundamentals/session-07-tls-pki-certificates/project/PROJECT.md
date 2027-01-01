# پروژهٔ جلسهٔ ۷ — Private CA Kit

یک اسکریپت `make-ca.sh` بنویسید که:
- root CA بسازد (۱۰ ساله)
- برای هر پروژه یک intermediate بسازد
- server cert با SAN دلخواه صادر کند
- `verify-all.sh` همهٔ certها را verify کند

## راه‌حل

`src/pki-lab.sh` را گسترش دهید — بخش‌های root CA و sign را به توابع تبدیل کنید.
