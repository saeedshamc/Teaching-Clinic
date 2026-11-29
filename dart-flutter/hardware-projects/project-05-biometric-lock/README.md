# پروژه ۵ — Biometric Lock

قفل بیومتریک با اثر انگشت یا تشخیص چهره.

## سخت‌افزار مورد استفاده
- Fingerprint sensor / Face ID
- Secure hardware enclave

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```

## نکات
- `local_auth` برای biometric authentication
- روی Android باید `USE_BIOMETRIC` permission باشد
- روی iOS باید `NSFaceIDUsageDescription` در Info.plist باشد
