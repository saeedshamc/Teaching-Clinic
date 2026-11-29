# پروژه ۵ — Biometric Lock

## اهداف یادگیری
- `local_auth` برای اثر انگشت/Face ID
- `canCheckBiometrics` و `isDeviceSupported`
- `authenticate(localizedReason:, options:)`
- `AuthenticationOptions` (biometricOnly, stickyAuth)

## پیش‌نیازها
- async/await و try/catch

## سخت‌افزار
- Fingerprint sensor / Face ID / Secure Enclave

## تئوری
- `local_auth` روی Android از BiometricPrompt و روی iOS از LAContext استفاده می‌کند
- `biometricOnly: false` اجازهٔ PIN/pattern fallback می‌دهد
- `stickyAuth: true` صفحه را روی prompt نگه می‌دارد

## خطاها
- Android: `USE_BIOMETRIC` permission در Manifest
- iOS: `NSFaceIDUsageDescription` در Info.plist
- `PlatformException` وقتی کاربر cancel می‌کند

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
