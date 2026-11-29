# پروژه ۳ — Bluetooth Scanner

اسکن و اتصال به دستگاه‌های Bluetooth Low Energy اطراف.

## سخت‌افزار مورد استفاده
- Bluetooth LE radio
- RSSI (قدرت سیگنال)

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```

## نکات
- `flutter_blue_plus` برای BLE
- روی iOS باید `NSBluetoothAlwaysUsageDescription` در Info.plist باشد
- روی Android به location permission هم نیاز است (برای BLE scan)
