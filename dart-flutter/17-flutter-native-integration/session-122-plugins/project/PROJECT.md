# پروژه جلسه ۱۲۲ — My First Plugin

## صورت پروژه
یک plugin واقعی بسازید:
1. `flutter create --template=plugin my_device_info`
2. `MethodChannel` برای `getPlatformVersion` و `getDeviceInfo`
3. Kotlin (Android) و Swift (iOS) پیاده‌سازی
4. `example/` app که API را تست کند
5. `pubspec.yaml` با plugin platforms
6. `CHANGELOG.md` و `README.md` برای plugin

## تحویل
- پوشهٔ plugin کامل با `example/`
- `flutter run` در example کار کند
- `dart pub publish --dry-run` بدون خطا
