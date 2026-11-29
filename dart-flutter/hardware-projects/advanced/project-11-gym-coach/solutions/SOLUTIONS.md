# پاسخ تمرین‌های پروژه ۱۱

## آسان

### ۱. Torso only
```dart
final torso = [leftShoulder, rightShoulder, leftHip, rightHip];
// فقط این‌ها را در CustomPainter بکشید
```

### ۲. Confidence
```dart
if (landmark.likelihood > 0.7) draw();
```

## متوسط

### ۳. Squat counter
```dart
// Hip-Knee-Ankle angle
final angle = _angle(hip, knee, ankle);
if (angle < 90 && !_wasSquatting) { _reps++; _wasSquatting = true; }
if (angle > 160) _wasSquatting = false;
```

### ۴. Angle display
```dart
Text('Knee: ${angle.toStringAsFixed(1)}°')
```

## سخت

### ۵. Form correction
```dart
if (exercise == 'squat' && kneeAngle > 120) {
  setState(() => _formWarning = 'Knees too far forward');
}
```

### ۶. Workout history
```dart
// sqflite: {exercise, reps, sets, date, duration}
```
