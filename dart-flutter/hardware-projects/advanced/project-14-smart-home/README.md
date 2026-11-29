# پروژه ۱۴ — Smart Home Remote

کنترل لوازم خانگی هوشمند از طریق MQTT + اسکن دستگاه‌های BLE.

## سخت‌افزار + IoT
- Bluetooth LE scan
- MQTT protocol
- Device state management

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```

## نکات
- `mqtt_client` برای ارتباط با broker
- `flutter_blue_plus` برای BLE devices
- MQTT topics: `home/<room>/<device>`
