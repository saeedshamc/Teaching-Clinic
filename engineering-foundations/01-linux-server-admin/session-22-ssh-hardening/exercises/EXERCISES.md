# تمرین‌های جلسهٔ ۲۲

## آسان
۱. `pytest test_sshd_audit.py` را اجرا کنید.
۲. `python sshd_audit.py sshd_config_hardened` را اجرا و همهٔ PASSها را ببینید.

## متوسط
۳. `sshd -T` را در ef-vm روی config فعلی اجرا و با hardened مقایسه کنید.
۴. یک `Match User deploy` block به config اضافه کنید که برای deploy فقط forwarding مجاز باشد.

## سخت
۵. `sshd_audit.py` را گسترش دهید تا `AllowUsers`/`AllowGroups` whitelist را هم چک کند.
۶. یک rollback script بنویسید که config را به backup برگرداند و verify کند.
