# پاسخ تمرین‌های پروژه ۲۱

## آسان

### ۱. Step counter
```dart
// accelerometer magnitude > threshold → step
// debounce: min 300ms between steps
```

### ۲. Heading
```dart
final heading = atan2(magX, magY) * 180 / pi;
// normalize to 0-360
```

## متوسط

### ۳. Dead reckoning
```dart
position.x += stepLength * sin(headingRad);
position.y += stepLength * cos(headingRad);
// Draw on floor plan
```

### ۴. Floor plan
```dart
CustomPaint(painter: FloorPlanPainter(rooms, walls, doors))
// SVG یا custom drawing
```

## سخت

### ۵. Landmark correction
```dart
// User taps on map → set position to that point
// Resume dead reckoning from there
```

### ۶. Multi-floor
```dart
// Floor selector → different floor plan + reset position
// Stairs detection via barometer (if available)
```
