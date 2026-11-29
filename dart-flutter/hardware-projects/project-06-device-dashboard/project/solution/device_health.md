# پاسخ پروژهٔ Device Health Monitor

```dart
// Alert rules
final alerts = <String>[];
if (_batteryLevel < 15) alerts.add('Battery critical');
if (_connection == ConnectivityResult.none) alerts.add('Offline');
if (_batteryTemp > 40) alerts.add('Overheating');
// Display alerts + send notification
```
