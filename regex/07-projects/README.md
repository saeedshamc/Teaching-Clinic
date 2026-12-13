# پروژه‌های پیشرفتهٔ Regex — ۲۰ پروژه

هر پوشه یک ابزار واقعی است: کد JavaScript و Python، تست، و README با خروجی
واقعی. دستور کار هر پروژه در README خودش است.

| # | پروژه | موضوع |
|---|---|---|
| ۰۱ | [highlighter](project-01-highlighter/) | رنگ‌آمیزی کد با توکنایزر regex |
| ۰۲ | log-query | پرس‌وجوی لاگ با زبان کوچک |
| ۰۳ | template | موتور قالب با شرط و فیلتر |
| ۰۴ | globstar | تبدیل glob به regex |
| ۰۵ | grep-lite | ابزار جست‌وجو با context |
| ۰۶ | router | مسیر وب با پارامتر |
| ۰۷ | redact | پنهان‌سازی دادهٔ شخصی |
| ۰۸ | config | پارسر INI و کلید-مقدار |
| ۰۹ | csv-fix | ترمیم CSV شکسته |
| ۱۰ | url-rewrite | پاک‌سازی و بازنویسی نشانی |
| ۱۱ | date-normalize | نرمال‌سازی تاریخ و رقم |
| ۱۲ | duration | پارس بازهٔ زمانی |
| ۱۳ | case-convert | تبدیل نام‌گذاری کد |
| ۱۴ | search-index | نمایهٔ جست‌وجوی واژه |
| ۱۵ | ansi-clean | پاک‌سازی رنگ ترمینال |
| ۱۶ | sql-split | جدا کردن دستور SQL |
| ۱۷ | diff-lines | مقایسهٔ خط‌به‌خط |
| ۱۸ | mask-log | لاگ امن بدون دادهٔ حساس |
| ۱۹ | lint-regex | بازرس الگو |
| ۲۰ | bench-regex | سنجش هزینهٔ الگو |

## ساختار هر پروژه

```text
project-NN-name/
  README.md      توضیح، خروجی واقعی، یافته‌ها
  name.js        پیاده‌سازی JavaScript
  name.py        پیاده‌سازی Python
  name.test.js   تست با node --test
  test_name.py   تست با pytest
```

## اجرا

```bash
cd project-01-highlighter
node --test
py -3 -m pytest -q
node highlighter.js
py -3 highlighter.py
```

## وضعیت

فهرست تیک‌ها در [`PROGRESS.md`](PROGRESS.md) است.
