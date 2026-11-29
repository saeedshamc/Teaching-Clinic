# پروژه ۹ — Audio Notes

ضبط صدا با میکروفون و پخش آن.

## سخت‌افزار مورد استفاده
- Microphone
- Audio playback
- File storage

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```

## نکات
- `record` برای ضبط صدا
- `audioplayers` برای پخش
- `permission_handler` برای microphone permission
- `path_provider` برای ذخیره فایل
