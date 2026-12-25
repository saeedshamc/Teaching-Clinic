# تمرین‌های جلسهٔ ۱۹

## آسان
۱. `pytest test_ipcalc.py` را اجرا کنید.
۲. `net-inspect.sh` را در ef-lab اجرا و interfaces را ببینید.

## متوسط
۳. `ipcalc.py` را برای `172.16.0.0/12` اجرا کنید — subnet و host count را حساب کنید.
۴. `ss -tlnp` را اجرا و سرویس‌های listening را لیست کنید.

## سخت
۵. `ipcalc.py` را گسترش دهید تا `expand_cidr('10.0.0.0/30')` همهٔ IPs را بدهد.
۶. یک `net-diag.sh` بنویسید که ping gateway، DNS resolution و port check را یکجا انجام دهد.
