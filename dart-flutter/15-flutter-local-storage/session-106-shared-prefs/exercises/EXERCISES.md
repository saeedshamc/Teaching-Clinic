# تمرین‌های جلسه ۱۰۶ — shared_preferences

## آسان
1. فیلد `username` به `SettingsRepository` اضافه کنید و در UI یک TextField برای آن بسازید.
2. `getKeys()` را استفاده کنید تا همهٔ keyهای ذخیره‌شده را در UI لیست کنید.

## متوسط
3. یک مدل `UserProfile` (name, email, avatar) را به‌صورت JSON در prefs ذخیره و بازیابی کنید.
4. `SettingsRepository` را طوری تغییر دهید که تغییرات را با `Stream`/`ValueNotifier` notify کند تا UI خودکار آپدیت شود.

## سخت
5. یک `Migration` بنویسید: اگر `appVersion` قدیمی بود، کلیدهای قدیمی را به فرمت جدید تبدیل کنید.
6. `shared_preferences` را با `SharedPreferencesAsync` (API جدیدتر) مقایسه کنید و migration path را توضیح دهید.
