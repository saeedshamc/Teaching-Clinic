# پاسخ تمرین‌های پروژه ۱۹

## آسان

### ۱. Tilt joystick
```dart
final x = (accel.x * 127).round().clamp(-127, 127);
final y = (accel.y * 127).round().clamp(-127, 127);
// نمایش joystick position
```

### ۲. Button vibration
```dart
onTap: () {
  _sendInput('button_a');
  Vibration.vibrate(duration: 50);
}
```

## متوسط

### ۳. HID report
```dart
// BLE HID input report: buttons(1B) + axes(2B) + hat(1B)
// Format depends on device descriptor
```

### ۴. Dead zone
```dart
if (abs(x) < 10) x = 0;
if (abs(y) < 10) y = 0;
```

## سخت

### ۵. Game profiles
```dart
class GameProfile {
  Map<String, String> buttonMap;
  double sensitivity;
  bool invertY;
}
```

### ۶. WebSocket bridge
```dart
final ws = WebSocketChannel.connect(Uri.parse('ws://pc:8080'));
ws.sink.add(jsonEncode({'type': 'input', 'button': 'a'}));
```
