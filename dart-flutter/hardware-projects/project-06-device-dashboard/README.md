# پروژه ۶ — Device Dashboard

## اهداف یادگیری
- `battery_plus` برای باتری (level، state،charging stream)
- `device_info_plus` برای مدل، سازنده، OS
- `connectivity_plus` برای نوع شبکه (wifi/mobile/none)
- `Timer.periodic` برای polling داده‌های غیر-str streaming

## پیش‌نیازها
- Streams و async/await

## سخت‌افزار
- Battery sensor، WiFi/Cellular radio، System info APIs

## تئوری
- `battery_plus` استریم `batteryState` دارد ولی `batteryLevel` استریم ندارد → با Timer poll می‌کنیم
- `Connectivity().onConnectivityChanged` استریم وضعیت شبکه است
- `DeviceInfoPlugin` platform-specific info می‌دهد

## نکات
- `batteryLevel` بین 0-100 است؛ روی بعضی دستگاه‌ها پشتیبانی نمی‌شود → -1
- `AndroidInfo` و `IosDeviceInfo` type متفاوت دارند → pattern matching

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
