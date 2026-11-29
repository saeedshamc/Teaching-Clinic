# پروژه جلسه ۱۰۶ — Settings Manager

## صورت پروژه
یک اپ تنظیمات بسازید که:
1. `SettingsRepository` با `SharedPreferences` داشته باشد
2. تنظیمات: dark mode, font size, language (fa/en), notifications, username
3. همهٔ تغییرات بلافاصله ذخیره و بعد از restart بازیابی شوند
4. دکمهٔ «export settings» که همه را به JSON چاپ/کپی کند
5. دکمهٔ «import» که JSON را بخواند و اعمال کند

## راهنمای پیاده‌سازی
- `SharedPreferences.getInstance()` را در `initState` بگیرید
- Repository را به UI inject کنید (constructor یا field)
- برای export از `jsonEncode` روی map همهٔ کلیدها استفاده کنید
