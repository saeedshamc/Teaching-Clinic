# پروژه ۸ — QR Scanner

اسکن QR code و بارکد با دوربین، همراه با فلش.

## سخت‌افزار مورد استفاده
- Camera
- Torch (flashlight)
- Barcode detection

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```

## نکات
- `mobile_scanner` برای QR/barcode scanning
- `toggleTorch()` برای کنترل فلش
- از `capture.barcodes` برای دسترسی به نتایج
