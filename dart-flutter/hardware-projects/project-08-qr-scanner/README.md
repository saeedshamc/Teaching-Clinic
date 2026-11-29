# پروژه ۸ — QR Scanner

## اهداف یادگیری
- `mobile_scanner` برای اسکن QR/barcode
- `MobileScannerController` lifecycle
- `onDetect` callback و `BarcodeCapture`
- toggle flashlight و switch camera

## پیش‌نیازها
- async و camera permission concepts

## سخت‌افزار
- Rear camera + flash

## تئوری
- `MobileScanner(controller:)` ویجت اسکنر است
- `controller.start()/stop()/dispose()` lifecycle
- `BarcodeCapture.barcodes` لیست barcode های تشخیص‌داده‌شده
- `barcode.rawValue` محتوای متنی
- `controller.toggleTorch()` و `switchCamera()`

## خطاها
- Android: `CAMERA` permission
- iOS: `NSCameraUsageDescription`
- `PlatformException` وقتی دوربین در دسترس نیست

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
