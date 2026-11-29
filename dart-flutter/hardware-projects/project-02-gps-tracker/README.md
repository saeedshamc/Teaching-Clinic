# پروژه ۲ — GPS Tracker

ردیابی موقعیت زنده با نقشهٔ تعاملی (OpenStreetMap) و رسم مسیر حرکت.

## سخت‌افزار مورد استفاده
- GPS / Location services
- Live position stream

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```

## نکات
- `geolocator` برای دریافت موقعیت
- `flutter_map` برای نقشه بدون API key
- `permission_handler` برای location permission
