# تمرین‌های جلسه ۱۱۰ — flutter_secure_storage

## آسان
1. `TokenManager` را طوری تغییر دهید که `refreshToken` را هم جداگانه ذخیره کند.
2. در UI دکمه‌ای برای «کپی token» اضافه کنید که token را در clipboard بگذارد.

## متوسط
3. یک `BiometricGate` بنویسید که قبل از خواندن token، اثر انگشت/FaceID بخواهد (local_auth).
4. `TokenManager` را با انقضا (expiry) بنویسید: token + timestamp ذخیره کنید و بعد از X دقیقه logout کنید.

## سخت
5. یک `SecureStorage` wrapper بنویسید که JSON objects را encrypt کند قبل از ذخیره (با AES از `encrypt` package).
6. `flutter_secure_storage` را با `shared_preferences` مقایسه کنید و یک migration بنویسید که token قدیمی را به secure منتقل کند.
