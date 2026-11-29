# پروژه ۱۷ — Warehouse Scanner Pro (پیشرفته)

## اهداف یادگیری
- `mobile_scanner` برای barcode scanning
- `geolocator` برای geo-tag هر رکورد
- `sqflite` برای inventory DB
- Bluetooth thermal printer (در صورت موجود بودن)

## پیش‌نیازها
- projects ۲، ۸، و session-107 (sqflite)

## سخت‌افزار
- Camera + GPS + Bluetooth printer (optional)

## تئوری
- Scan → parse barcode → lookup در DB → update quantity
- Geo-tag: `Geolocator.getCurrentPosition()` → lat/lng در record
- SQLite schema: products, inventory_movements, locations
- Printer: `flutter_blue_plus` → ESC/POS commands

## نکات
- Barcode formats: EAN-13, UPC, Code128, QR
- Offline-first: همه چیز local، sync بعداً
- `sqflite` schema versioning برای migrations

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
