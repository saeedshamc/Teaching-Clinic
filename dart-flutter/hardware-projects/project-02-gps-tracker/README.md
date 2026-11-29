# پروژه ۲ — GPS Tracker

## اهداف یادگیری
- دریافت موقعیت زنده با `geolocator`
- `getPositionStream` برای tracking مداوم
- نمایش نقشه با `flutter_map` (OpenStreetMap — بدون API key)
- رسم مسیر حرکت با `PolylineLayer`
- درخواست location permission

## پیش‌نیازها
- `Stream` و `StreamSubscription`
- آشنایی با widgetهای Flutter

## سخت‌افزار
- GPS / Location services

## تئوری

### Streams
`Geolocator.getPositionStream` یک `Stream<Position>` برمی‌گرداند که با هر movement به‌روز می‌شود. `distanceFilter`determines حداقل فاصله برای update.

### flutter_map
برخلاف `google_maps_flutter`، `flutter_map` به API key نیاز ندارد و tile های OpenStreetMap را نشان می‌دهد.

### PolylineLayer
مسیر حرکت را با لیستی از `LatLng` و `PolylineLayer` رسم می‌کنیم.

## خطاهای رایج
- `LocationPermission.denied` → باید permission request شود
- `locationServicesDisabled` → GPS خاموش است
- `userAgentPackageName` باید در TileLayer ست شود (الزامی OSM)

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
