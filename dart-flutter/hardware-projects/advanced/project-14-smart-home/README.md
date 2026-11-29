# پروژه ۱۴ — Smart Home Remote (پیشرفته)

## اهداف یادگیری
- `flutter_blue_plus` برای BLE devices
- `mqtt_client` برای MQTT broker
- State sync بین BLE و MQTT
- Automation rules (time-based, sensor-triggered)

## پیش‌نیازها
- projects ۳ و ۶
- MQTT protocol concepts

## سخت‌افزار
- BLE smart devices (lamps, sensors) + MQTT broker

## تئوری
- BLE: `FlutterBluePlus.startScan` → `device.connect()` → GATT characteristics
- MQTT: `MqttServerClient` → `connect()` → `subscribe(topic)` → `publishMessage`
- State sync: BLE device state ↔ MQTT topic
- Automation: `Timer` یا `Stream` triggers → actions

## نکات
- MQTT broker: Mosquitto, HiveMQ, AWS IoT
- BLE pairing: بعضی دستگاه‌ها نیاز به pairing دارند
- `MqttClientPayloadBuilder` → `.payload` getter (نه `.build()`)

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
