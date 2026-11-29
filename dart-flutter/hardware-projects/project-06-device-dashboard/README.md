# پروژه ۶ — Device Dashboard

داشبورد اطلاعات سخت‌افزاری دستگاه: باتری، مدل دستگاه، نسخه OS، اتصال شبکه.

## سخت‌افزار مورد استفاده
- Battery sensor
- Device info
- Network connectivity

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```

## نکات
- `battery_plus` برای وضعیت باتری
- `device_info_plus` برای اطلاعات دستگاه
- `connectivity_plus` برای وضعیت شبکه
