# پروژه ۱۵ — Health Monitor (پیشرفته)

## اهداف یادگیری
- `pedometer` برای گام‌شمار
- `sensors_plus` برای accelerometer-based activity
- `battery_plus` برای battery-aware monitoring
- `shared_preferences` برای daily stats persistence
- Activity recognition (walk/run/cycle)

## پیش‌نیازها
- projects ۶ و ۷
- DateTime و Timer

## سخت‌افزار
- Accelerometer + Pedometer sensor (در صورت وجود) + Battery

## تئوری
- `Pedometer.stepCountStream` — گام‌های امروز (Android/iOS)
- `accelerometerEvents` برای activity detection (walk vs run vs idle)
- `Battery` برای کاهش frequency هنگام low battery
- Daily reset با `DateTime.now()` comparison

## نکات
- `pedometer` فقط روی دستگاه‌های با step counter hardware کار می‌کند
- `ACTIVITY_RECOGNITION` permission برای Android 10+
- `batteryLevel` برای adaptive sampling

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
