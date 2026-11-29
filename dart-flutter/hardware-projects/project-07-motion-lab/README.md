# پروژه ۷ — Motion Lab

نمایش زندهٔ داده‌های شتاب‌سنج، ژیروسکوپ و مغناطیس‌سنج.

## سخت‌افزار مورد استفاده
- Accelerometer
- Gyroscope
- Magnetometer

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```

## نکات
- `sensors_plus` برای دسترسی به sensor streams
- داده‌ها به‌صورت real-time به‌روز می‌شوند
- می‌توانید از این داده‌ها برای بازی یا AR استفاده کنید
