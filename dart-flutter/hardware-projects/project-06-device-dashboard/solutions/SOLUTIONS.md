# پاسخ تمرین‌های پروژه ۶

## آسان

### ۱. Battery progress
```dart
LinearProgressIndicator(value: _batteryLevel / 100)
Text('${_batteryLevel.toStringAsFixed(0)}%')
```

### ۲. Charging icon
```dart
Icon(_isCharging ? Icons.battery_charging_full : Icons.battery_full)
```

## متوسط

### ۳. Battery health
```dart
// Android: BatteryManager.BATTERY_HEALTH via platform channel
// یا از dumpsys battery — نیاز به native code
```

### ۴. Drain log
```dart
// هر 60 ثانیه: insert {level, state, time} در sqflite
// نمودار با fl_chart
```

## سخت

### ۵. Low battery alert
```dart
if (_batteryLevel < 20 && !_isCharging) {
  await flutterLocalNotificationsPlugin.show(...);
}
```

### ۶. JSON export
```dart
final report = {
  'model': _deviceInfo.model,
  'os': _deviceInfo.version.release,
  'battery': _batteryLevel,
  'network': _connectionStatus,
};
```
