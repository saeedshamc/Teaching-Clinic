# پروژه ۳ — Bluetooth Scanner

## اهداف یادگیری
- اسکن دستگاه‌های BLE با `flutter_blue_plus`
- `scanResults` stream و RSSI
- اتصال به دستگاه (`device.connect()`)
- مدیریت permission بلوتوث

## پیش‌نیازها
- Streams و StreamSubscription
- ListView و state management

## سخت‌افزار
- Bluetooth LE radio

## تئوری
- `FlutterBluePlus.startScan(timeout:)` اسکن را شروع می‌کند
- `scanResults` استریم نتایج زنده را می‌دهد
- `device.connect()` اتصال GATT را برقرار می‌کند
- RSSI = قدرت سیگنال (dBm، هرچه نزدیک‌تر به 0 بهتر)

## خطاهای رایج
- روی Android اسکن BLE به location permission هم نیاز دارد
- iOS: `NSBluetoothAlwaysUsageDescription` باید در Info.plist باشد
- فراموش کردن `stopScan()` → مصرف باتری

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
