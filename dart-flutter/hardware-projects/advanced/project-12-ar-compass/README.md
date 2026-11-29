# پروژه ۱۲ — AR Compass Navigator (پیشرفته)

## اهداف یادگیری
- ترکیب `sensors_plus` (magnetometer + accelerometer) + GPS + نقشه
- محاسبهٔ bearing با magnetometer
- نمایش heading روی نقشه با rotation
- تبدیل coordinate frames (device → world)

## پیش‌نیازها
- projects ۲ و ۷
- trig: atan2, sin, cos

## سخت‌افزار
- Magnetometer + Accelerometer + GPS

## تئوری
- Magnetometer → raw magnetic field (µT) در 3 محور
- Tilt compensation با accelerometer → true heading
- `atan2` روی horizontal components → bearing
- `heading` در نقشه = rotation widget یا MapController.rotate

## نکات
- Calibration compass قبل از استفاده
- Magnetic interference (فلز، GPS) → خطا
- `flutter_map` از `MapController.rotate()` پشتیبانی می‌کند

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
