# پاسخ تمرین‌های جلسه ۵۲

## آسان
```bash
flutter run
# در ترمینال:
# r → Hot Reload (state حفظ می‌شود)
# R → Hot Restart (state ریست)
# q → quit
```

## متوسط
```dart
// VS Code: کلیک روی خط → red dot → debug → step over (F10)
// DevTools:
// flutter pub global activate devtools
// flutter pub global run devtools
```

## سخت
```dart
// assert — فقط debug mode
assert(_counter >= 0, 'Counter negative');

// Performance overlay
MaterialApp(
  showPerformanceOverlay: true,
  home: ...
)

// debugPrint vs print
debugPrint('msg'); // throttled, safe for Flutter
```
