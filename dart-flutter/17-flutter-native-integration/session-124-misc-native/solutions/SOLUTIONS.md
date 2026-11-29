# پاسخ تمرین‌های جلسه ۱۲۴

## آسان

### ۱. Platform check
```dart
Text('OS: ${Platform.operatingSystem}');
Text('Version: ${Platform.operatingSystemVersion}');
```

### ۲. getDeviceModel
```dart
// Flutter
final model = await _channel.invokeMethod<String>('getDeviceModel');

// Kotlin
"getDeviceModel" -> result.success(Build.MODEL)

// Swift
if call.method == "getDeviceModel" {
  result(UIDevice.current.model)
}
```

## متوسط

### ۳. Gyroscope EventChannel
```dart
// Kotlin
sensorManager?.getDefaultSensor(Sensor.TYPE_GYROSCOPE)
// onSensorChanged:
eventSink?.success(event?.values?.map { it.toDouble() })
```
```dart
_sensorSub = _eventChannel.receiveBroadcastStream().listen((event) {
  final gyro = (event as List).cast<double>();
  print('Gyro: ${gyro[0]}, ${gyro[1]}, ${gyro[2]}');
});
```

### ۴. distanceFilter
```dart
Geolocator.getPositionStream(
  locationSettings: const LocationSettings(
    accuracy: LocationAccuracy.best,
    distanceFilter: 20, // only update every 20 meters
  ),
).listen((pos) { /* ... */ });
```

## سخت

### ۵. Screen brightness
```dart
// Flutter
final level = await _channel.invokeMethod<double>('getBrightness');
await _channel.invokeMethod('setBrightness', {'value': 0.5});

// Kotlin
"setBrightness" -> {
  val window = activity?.window
  val lp = window?.attributes
  lp?.screenBrightness = (call.arguments as Map<*, *>)['value'] as Float
  window?.attributes = lp
  result.success(null)
}
```

### ۶. Vibration
```dart
dependencies:
  vibration: ^3.x

Vibration.vibrate(duration: 500);
Vibration.vibrate(pattern: [0, 500, 200, 500]);
```

### ۷. Local notifications
```dart
final plugin = FlutterLocalNotificationsPlugin();
await plugin.initialize(const InitializationSettings(
  android: AndroidInitializationSettings('@mipmap/ic_launcher'),
  iOS: DarwinInitializationSettings(),
));

await plugin.show(
  0,
  'Title',
  'Body',
  const NotificationDetails(
    android: AndroidNotificationDetails('channel', 'Notifications'),
  ),
);
```
