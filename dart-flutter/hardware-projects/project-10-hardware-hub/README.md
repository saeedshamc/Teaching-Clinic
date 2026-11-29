# پروژه ۱۰ — Hardware Hub

## اهداف یادگیری
- `torch_light` برای flashlight
- `vibration` برای haptic feedback
- `wakelock_plus` برای keep screen on
- ترکیب چند API سخت‌افزاری در یک اپ

## پیش‌نیازها
- async و permission handling

## سخت‌افزار
- Flash LED، Vibration motor، Screen

## تئوری
- `TorchLight.enableTorch()/disableTorch()` — torch on/off
- `Vibration.vibrate()` یا `Vibration.vibrate(pattern:)`
- `WakelockPlus.enable()/disable()` — صفحه روشن می‌ماند
- `hasVibrator`, `hasAmplitudeControl` چک قابلیت

## نکات
- Android: `VIBRATE` permission
- torch ممکن است روی بعضی دستگاه‌ها پشتیبانی نشود → `isTorchAvailable`
- wakelock باتری می‌خورد → در dispose غیرفعال کنید

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
