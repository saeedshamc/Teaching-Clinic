# پاسخ تمرین‌های جلسه ۱۱۹

## آسان

### ۱. getDeviceInfo
```dart
final deviceInfo = await _channel.invokeMethod<Map>('getDeviceInfo');
print('Model: ${deviceInfo?['model']}, OS: ${deviceInfo?['os']}');
```
Kotlin:
```kotlin
"getDeviceInfo" -> {
  result.success(mapOf(
    "model" to Build.MODEL,
    "os" to Build.VERSION.RELEASE,
    "brand" to Build.BRAND,
  ))
}
```

### ۲. Flutter method handler
```dart
_channel.setMethodCallHandler((call) async {
  if (call.method == 'getFlutterData') {
    return {'key': 'value', 'timestamp': DateTime.now().toIso8601String()};
  }
  throw MissingPluginException('Unknown method: ${call.method}');
});
```

## متوسط

### ۳. Accelerometer EventChannel
```dart
final accelStream = _eventChannel.receiveBroadcastStream();
accelStream.listen((event) {
  final values = event as List<double>;
  print('x: ${values[0]}, y: ${values[1]}, z: ${values[2]}');
});
```
Kotlin:
```kotlin
override fun onSensorChanged(event: SensorEvent?) {
  eventSink?.success(event?.values?.map { it.toDouble() })
}
```

### ۴. BasicMessageChannel
```dart
static const _messageChannel = BasicMessageChannel<Object>(
  'com.example/messages',
  StandardMessageCodec(),
);

final response = await _messageChannel.send({'type': 'ping'});
```

## سخت

### ۵. پکیج battery
```dart
// lib/battery_channel.dart
class BatteryChannel {
  static const _channel = MethodChannel('com.example/battery');
  static Future<int> getLevel() async {
    return await _channel.invokeMethod('getBatteryLevel') ?? -1;
  }
}
// pubspec.yaml: flutter plugin با android/ و ios/ folders
```

### ۶. iOS Swift
```swift
// AppDelegate.swift
let channel = FlutterMethodChannel(
  name: "com.example/device",
  binaryMessenger: controller.binaryMessenger
)
channel.setMethodCallHandler { call, result in
  switch call.method {
  case "getBatteryLevel":
    UIDevice.current.isBatteryMonitoringEnabled = true
    result(Int(UIDevice.current.batteryLevel * 100))
  default:
    result(FlutterMethodNotImplemented)
  }
}
```

### ۷. Pigeon
```bash
dart run pigeon --input pigeons/device.dart
```
```dart
// pigeons/device.dart
@ConfigurePigeon([PigeonOptions DartOptions()])
@HostApi()
abstract class DeviceApi {
  int getBatteryLevel();
  String greet(String name, int age);
}
```
این type-safe است و خطای compile-time می‌دهد به‌جای runtime.
