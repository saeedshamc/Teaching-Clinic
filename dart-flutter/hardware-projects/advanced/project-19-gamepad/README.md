# پروژه ۱۹ — Gaming Controller Bridge (پیشرفته)

## اهداف یادگیری
- `flutter_blue_plus` برای BLE gamepad connection
- `sensors_plus` برای accelerometer tilt input
- `vibration` برای haptic feedback
- BLE HID یا custom protocol برای input injection

## پیش‌نیازها
- projects ۳ و ۷
- Game controller protocols (HID, BLE GATT)

## سخت‌افزار
- BLE gamepad یا phone-as-controller + PC/console

## تئوری
- BLE HID: device advertises HID service → connect → send input reports
- Accelerometer: tilt → analog stick values (x,y → -127..127)
- Vibration: `Vibration.vibrate()` یا custom motor control via BLE
- Input mapping: buttons → key codes, axes → joystick

## نکات
- iOS: BLE HID limited — MFi required for real gamepads
- Android: BLE HID host mode
- Latency critical → minimize processing, direct BLE writes

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
