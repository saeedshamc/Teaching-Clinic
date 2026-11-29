# پاسخ تمرین‌های پروژه ۱۰

## آسان

### ۱. SOS vibration
```dart
await Vibration.vibrate(pattern: [0, 500, 200, 500, 200, 500]);
```

### ۲. Auto-torch
```dart
// در WidgetsBindingObserver didChangeAppLifecycleState
if (state == AppLifecycleState.paused) await TorchLight.enableTorch();
```

## متوسط

### ۳. Conditional wakelock
```dart
if (_keepAwake) await WakelockPlus.enable(); else await WakelockPlus.disable();
```

### ۴. Morse torch
```dart
// dit = 100ms, dah = 300ms, gap = 100ms
// SOS: ... --- ... = 3×dit, 3×dah, 3×dit با gap ها
```

## سخت

### ۵. Shake unlock
```dart
// از Motion Lab: magnitude > threshold → unlock + vibration
```

### ۶. Status dashboard
```dart
final hasTorch = await TorchLight.isTorchAvailable();
final hasVibrator = await Vibration.hasVibrator();
final hasWakelock = true; // همیشه
```
