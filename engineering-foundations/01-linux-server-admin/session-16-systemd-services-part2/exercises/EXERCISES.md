# تمرین‌های جلسهٔ ۱۶

## آسان
۱. `pytest test_analyze_unit.py` را اجرا کنید.
۲. `python analyze_unit.py hardened.service` را اجرا و score را تفسیر کنید.

## متوسط
۳. unit خودتان را بنویسید و با analyze_unit.py چک کنید — چه directiveهایی missing هستند؟
۴. `systemd-analyze security hardened.service` را در ef-vm اجرا کنید (real tool) و مقایسه کنید.

## سخت
۵. `analyze_unit.py` را طوری گسترش دهید که `systemd-analyze security` output را parse کند.
۶. یک unit با `DynamicUser=yes` بنویسید — مزایا/معایب را توضیح دهید.
