# پروژه ۴ — NFC Tool

خواندن تگ‌های NFC و نمایش شناسهٔ آن‌ها.

## سخت‌افزار مورد استفاده
- NFC radio
- NDEF tag reading

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```

## نکات
- `nfc_manager` برای NFC
- روی Android باید NFC در Manifest فعال باشد
- `tag.data['identifier']` شناسهٔ یکتای تگ است
