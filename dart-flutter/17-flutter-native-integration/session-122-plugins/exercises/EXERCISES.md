# تمرین‌های جلسه ۱۲۲ — ساخت پکیج و پلاگین

## آسان
1. یک package ساده بسازید با `Calculator` class و آن را در `example/` تست کنید.
2. `flutter create --template=package` را اجرا کنید و ساختار را بررسی کنید.

## متوسط
3. یک plugin ساده بسازید که `getPlatformVersion` را برگرداند — Kotlin و Swift هر دو.
4. `example/` app را در plugin بنویسید که API را تست کند.

## سخت
5. یک package با `MethodChannel` بسازید که `EventChannel` هم داشته باشد.
6. `pubspec.yaml` را برای plugin با platforms کامل (android, ios, web) تنظیم کنید.
7. `dart pub publish --dry-run` را روی package خودتان اجرا کنید.
