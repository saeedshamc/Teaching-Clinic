# پروژه جلسه ۱۲۱ — Clinic Finder

## صورت پروژه
یک اپ Clinic Finder بسازید که:
1. `permission_handler` برای camera + location
2. `camera` برای گرفتن عکس (اختیاری)
3. `geolocator` برای موقعیت فعلی
4. `google_maps_flutter` برای نمایش نقشه با حداقل ۳ marker
5. Marker ها را با `InfoWindow` و `onTap` قابل کلیک کنید
6. دکمهٔ "My Location" برای رفتن به موقعیت فعلی

## پکیج‌ها
```yaml
dependencies:
  camera: ^0.11.x
  permission_handler: ^11.x
  geolocator: ^13.x
  google_maps_flutter: ^2.x
  image_picker: ^1.x
```

## API Key
برای `google_maps_flutter` باید API key در AndroidManifest و AppDelegate تنظیم شود.
