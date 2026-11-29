# پروژه ۱۰ — Hardware Hub

مرکز کنترل سخت‌افزار: چراغ‌قوه، wakelock، و لرزش.

## سخت‌افزار مورد استفاده
- Flashlight (torch)
- Vibration motor
- Screen wake lock

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```

## نکات
- `torch_light` برای کنترل فلش
- `vibration` برای لرزش
- `wakelock_plus` برای جلوگیری از sleep شدن صفحه
