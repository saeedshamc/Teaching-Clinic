# پاسخ تمرین‌های پروژه ۱۲

## آسان

### ۱. Compass needle
```dart
CustomPaint(painter: CompassPainter(heading: _heading))
// needle = rotated container با Transform.rotate
```

### ۲. Marker
```dart
Marker(point: _position, child: Icon(Icons.my_location))
```

## متوسط

### ۳. Bearing to target
```dart
final bearing = Geolocator.bearingBetween(
  _position.latitude, _position.longitude,
  target.latitude, target.longitude,
);
```

### ۴. Tilt compensation
```dart
// rotation matrix با accelerometer برای tilt compensation
// bearing = atan2(magX, magY) - deviceOrientation
```

## سخت

### ۵. AR overlay
```dart
// Stack: CameraPreview (background) + compass needle (foreground)
```

### ۶. Waypoint nav
```dart
// arrow angle = bearing - heading
// arrow widget با rotation
```
