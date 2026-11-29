# پاسخ تمرین‌های پروژه ۷

## آسان

### ۱. Live chart
```dart
accelerometerEvents.listen((e) {
  setState(() { _data.add(e.x); if (_data.length > 100) _data.removeAt(0); });
});
// CustomPaint یا fl_chart LineChart
```

### ۲. Gyro progress
```dart
final magnitude = sqrt(e.x*e.x + e.y*e.y + e.z*e.z);
LinearProgressIndicator(value: (magnitude / 360).clamp(0, 1));
```

## متوسط

### ۳. Tilt angle
```dart
final tilt = atan2(e.x, sqrt(e.y*e.y + e.z*e.z)) * 180 / pi;
```

### ۴. Step detector
```dart
// threshold crossing روی z-axis
if (e.z > 1.2 && !_wasAbove) _stepCount++;
_wasAbove = e.z > 1.2;
```

## سخت

### ۵. Shake detection
```dart
// اگر برای >500ms مقدار magnitude > 15 → shake
final shakeWindow = <double>[];
// windowed check
```

### ۶. Dead reckoning
```dart
// integration: velocity += accel * dt; position += velocity * dt
// نیاز به calibration و drift compensation
```
