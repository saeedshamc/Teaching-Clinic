# جلسه ۱۲۳ — پروژهٔ capstone: Native Integration

## اهداف یادگیری
- ترکیب camera + location + maps + permissions در یک اپ واقعی
- ساختار لایه‌ای و state management
- Error handling برای native failures
- Testing با mock native channels

## پیش‌نیازها
- جلسات ۱۱۹–۱۲۲

## مدت زمان پیشنهادی
۹۰ دقیقه

## پروژه
یک اپ **Field Report** بسازید که:

### Features
1. **Camera:** گرفتن عکس با `camera` یا انتخاب با `image_picker`
2. **Location:** دریافت موقعیت فعلی با `geolocator`
3. **Map:** نمایش موقعیت روی `google_maps_flutter`
4. **Permissions:** درخواست camera + location با `permission_handler`
5. **Report:** ذخیرهٔ گزارش (photo + location + note) در لیست
6. **Detail:** نمایش گزارش با عکس و موقعیت روی نقشه

### ساختار داده
```dart
class FieldReport {
  final String id;
  final String note;
  final String? photoPath;
  final double latitude;
  final double longitude;
  final DateTime createdAt;
}
```

## کد مرجع
`lib/main.dart` و `project/solution/main.dart` یک پیاده‌سازی کامل ارائه می‌دهند.

## جمع‌بندی
این جلسه تمام مباحث Native Integration را در یک پروژهٔ واقعی ترکیب می‌کند:
- Platform Channels (مفاهیم)
- FFI (مفاهیم)
- Camera/Maps/Permissions (پیاده‌سازی)
- Plugin structure (مفاهیم)

**جلسه بعد:** جلسه ۱۲۴ — مباحث متفرقه Native.
