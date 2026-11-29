# پروژه ۷ — Motion Lab

## اهداف یادگیری
- `sensors_plus` برای accelerometer، gyroscope، magnetometer
- `accelerometerEvents` / `gyroscopeEvents` / `magnetometerEvents` streams
- تبدیل vector به magnitude و angle
- Calibration compass با magnetometer

## پیش‌نیازها
- Streams و math (sqrt, atan2)
- CustomPaint برای visualization

## سخت‌افزار
- IMU (Accelerometer + Gyroscope + Magnetometer)

## تئوری
- Accelerometer: g-force در 3 محور (هر محورها x,y,z)
- Gyroscope: چرخش در deg/s
- Magnetometer: میدان مغناطیسی µT — برای compass
- `sqrt(x²+y²+z²)` = magnitude
- `atan2(y,x)` = angle

## نکات
- iOS: `NSMotionUsageDescription` در Info.plist
- Android: `ACTIVITY_RECOGNITION` permission (از Android 10)
- Calibration: هشت که چرخش دستگاه

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
