# تمرین‌های جلسهٔ ۹

## آسان
۱. `pytest src/test_permcheck.py` را اجرا کنید.
۲. `perm-lab.sh` را داخل ef-lab اجرا و `ls -l` خروجی‌ها را ثبت کنید.

## متوسط
۳. `permcheck.py` را گسترش دهید: تابع `can_access(mode, who, perm, is_dir)` که قانون «directory بدون x» را مدل کند.
۴. `chmod` را برای سناریوهای مختلف تست کنید: file با 600، dir با 711.

## سخت
۵. یک `audit-perms.sh` بنویسید که world-writable files را در یک path پیدا کند.
۶. `permcheck.py` را طوری گسترش دهید که `stat` output واقعی را parse کند (در ef-lab).
