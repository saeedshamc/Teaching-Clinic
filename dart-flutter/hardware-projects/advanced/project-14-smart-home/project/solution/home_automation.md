# پاسخ پروژهٔ Home Automation Hub

```dart
// MQTT publish helper
Future<void> _publish(String topic, String payload) async {
  final builder = MqttClientPayloadBuilder();
  builder.addString(payload);
  client.publishMessage(topic, MqttQos.atLeastOnce, builder.payload);
}
// BLE control
await characteristic.write([value]);
```
