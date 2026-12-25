# پروژه: Sudo Policy

- `sudo-lab.sh` را در ef-lab اجرا و `visudo -c` را verify کنید
- یک sudoers.d file با ۳ سطح دسترسی (full/limited/read-only) بسازید
- `sudo-audit.sh` بنویسید و اجرا کنید
- گزارش: چه userهایی چه commandهایی می‌توانند اجرا کنند

## معیار موفقیت
- `visudo -c` بدون error
- NOPASSWD limited sudo کار کند
- audit script لیست NOPASSWD users را نشان دهد
