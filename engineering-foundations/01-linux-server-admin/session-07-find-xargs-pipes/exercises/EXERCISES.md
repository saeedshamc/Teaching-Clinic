# تمرین‌های جلسهٔ ۷

## آسان
۱. `make-fixture.sh` و `find-drills.sh` را اجرا کنید.
۲. `find /tmp/ef-fixture -name '*.log' -type f | wc -l` را دستی اجرا کنید.

## متوسط
۳. فایل‌های `*.tmp` قدیمی‌تر از fixture را با `-mtime` پیدا کنید.
۴. با `xargs -I{}` هر backup را به یک پوشهٔ جدید copy کنید.

## سخت
۵. یک `cleanup.sh` بنویسید که لاگ‌های قدیمی‌تر از ۷ روز را در `/tmp/ef-fixture/logs` پیدا و gzip کند (با dry-run option).
۶. `find` را طوری بهینه کنید که `node_modules` را prune کند.
