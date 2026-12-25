# تمرین‌های جلسهٔ ۱۰

## آسان
۱. `pytest test_aclcheck.py` را اجرا کنید.
۲. `acl-lab.sh` را داخل ef-lab اجرا و `getfacl` خروجی را ببینید.

## متوسط
۳. `aclcheck.py` را گسترش دهید تا `mask` را خودکار از روی `ls -l`+ sign تشخیص دهد.
۴. یک default ACL روی directory بسازید و یک فایل جدید در آن ایجاد کنید — ACL را verify کنید.

## سخت
۵. `acl-backup.sh` بنویسید که `getfacl -R` را روی یک tree بگیرد و `setfacl --restore` کند.
۶. سناریوی mask attack را با `aclcheck.py` شبیه‌سازی کنید: mask=r ولی named user=rwx → effective=r.
