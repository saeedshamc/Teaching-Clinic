# پاسخ پروژهٔ BLE Device Manager

```dart
// Connect + discover
await device.connect();
final services = await device.discoverServices();

// Subscribe to notifications
await char.setNotifyValue(true);
char.onValueReceived.listen((value) => print(value));
```
