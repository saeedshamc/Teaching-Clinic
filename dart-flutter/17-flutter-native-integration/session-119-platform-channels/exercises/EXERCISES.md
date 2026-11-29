# تمرین‌های جلسه ۱۱۹ — Platform Channels

## آسان
1. یک `MethodChannel` برای `getDeviceInfo` بنویسید که مدل دستگاه را برگرداند.
2. `setMethodCallHandler` را در Flutter اضافه کنید تا native بتواند از Flutter داده بگیرد.

## متوسط
3. `EventChannel` برای accelerometer بنویسید — x, y, z را stream کنید.
4. `StandardMessageCodec` را با `BasicMessageChannel` تست کنید.

## سخت
5. یک پکیج Flutter کامل بسازید که channel را wrap کند (`battery_plus` را تقلید کنید).
6. `MethodChannel` را برای iOS هم پیاده کنید (Swift).
7. `Pigeon` را برای type-safe channel استفاده کنید به‌جای MethodChannel دستی.
