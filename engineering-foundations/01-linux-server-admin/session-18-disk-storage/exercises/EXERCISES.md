# تمرین‌های جلسهٔ ۱۸

## آسان
۱. `pytest test_diskreport.py` را اجرا کنید.
۲. `disk-inspect.sh` را در ef-lab اجرا و خروجی را تحلیل کنید.

## متوسط
۳. `ncdu /tmp/ef-fixture` را نصب و اجرا کنید.
۴. در ef-vm یک فایل sparse بسازید (`truncate -s 10G`) و df/du تفاوت را ببینید.

## سخت
۵. یک LVM setup کامل در ef-vm انجام دهید: PV→VG→LV→ext4→mount→fstab.
۶. `diskreport.py` را گسترش دهید تا inode usage را هم parse کند.
