# پروژه جلسه ۱۰۰ — API Response Parser

## صورت پروژه
یک parser عمومی برای API بسازید که:
1. مدل‌های `Comment`, `Post`, `User` را با `fromJson`/`toJson` داشته باشد
2. تابع `parseList<T>(String body, T Function(Map) decode)` بنویسد که JSON array را به لیست مدل تبدیل کند
3. تابع `parsePaged<T>(String body, T Function(Map) decode)` برای پاسخ صفحه‌بندی‌شده
4. یک صفحهٔ UI داشته باشد که یک JSON نمونهٔ پیچیده (user + posts + comments) را parse و نمایش دهد

## محدودیت‌ها
- بدون پکیج خارجی (فقط dart:convert + flutter)
- همهٔ مدل‌ها باید `toJson` هم داشته باشند تا round-trip قابل تست باشد
