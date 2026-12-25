# تمرین‌های جلسهٔ ۱۷

## آسان
۱. `pytest test_journal_parse.py` را اجرا کنید.
۲. `journal_parse.py` را روی خروجی واقعی `journalctl` در ef-vm تست کنید.

## متوسط
۳. `app.logrotate` را در ef-vm نصب کنید و `logrotate -d` را اجرا کنید.
۴. `journalctl --disk-usage` و `journalctl --vacuum-size=100M` را تست کنید.

## سخت
۵. `journal_parse.py` را گسترش دهید تا ISO timestamps و JSON output را هم parse کند.
۶. یک logrotate config با `copytruncate` و یکی با `create+postrotate` مقایسه کنید.
