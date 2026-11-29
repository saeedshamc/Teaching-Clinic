# پروژه ۱۳ — Pro Camera Studio (پیشرفته)

## اهداف یادگیری
- `camera` API پیشرفته: zoom, exposure, focus
- `CameraController` features: setZoomLevel, setExposureOffset, setFocusPoint
- فیلترهای لحظه‌ای با `ColorFiltered` و `ImageFilter`
- Burst mode و metadata (GPS + orientation)

## پیش‌نیازها
- projects ۱ و ۸
- Image processing concepts

## سخت‌افزار
- Camera با manual controls (DSLR-like)

## تئوری
- `controller.setZoomLevel(double)` — digital zoom
- `controller.setExposureOffset(double)` — EV compensation
- `controller.setFocusPoint(Offset)` — tap-to-focus
- `controller.setExposurePoint(Offset)` — tap-to-meter
- `ImageFilter.matrix()` یا `ColorFilter.matrix()` برای فیلتر
- `controller.takePicture()` → XFile → metadata با EXIF

## نکات
- بعضی دستگاه‌ها manual controls را پشتیبانی نمی‌کنند → `controller.value` check
- Zoom range: `controller.value.minZoomLevel` تا `maxZoomLevel`
- Exposure range: `minExposureOffset` تا `maxExposureOffset`

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
