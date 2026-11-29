# پروژه ۱ — Smart Camera

اپ دوربین واقعی با قابلیت عکاسی، فیلم‌برداری و تعویض دوربین جلو/عقب.

## سخت‌افزار مورد استفاده
- Camera (عکاسی/ویدیو)
- Permission handling

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```

## نکات
- `camera` plugin به دسترسی دوربین نیاز دارد
- `permission_handler` برای درخواست runtime permission
- `ResolutionPreset.high` برای کیفیت بالا
