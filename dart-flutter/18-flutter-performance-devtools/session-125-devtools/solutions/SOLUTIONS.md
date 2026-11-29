# پاسخ تمرین‌های جلسه ۱۲۵

## آسان

### ۱. Performance Overlay
```dart
MaterialApp(
  showPerformanceOverlay: kDebugMode,
  home: MyHomePage(),
);
```
یا در `main()`:
```dart
void main() {
  runApp(MaterialApp(showPerformanceOverlay: true, home: MyHomePage()));
}
```

### ۲. debugPrint
```dart
import 'package:flutter/foundation.dart';

debugPrint('User tapped button at ${DateTime.now()}');
debugPrint('State: ${_state.toString()}');
```

## متوسط

### ۳. Rebuild Rainbow
1. `flutter run`
2. DevTools → Flutter Inspector
3. `Rebuild Rainbow` toggle را فعال کنید
4. روی دکمه کلیک کنید — widgetهایی که rebuild می‌شوند رنگی می‌شوند

### ۴. Widget Inspector
1. DevTools → Flutter Inspector
2. روی widget در اپ کلیک کنید (یا از tree انتخاب کنید)
3. Properties panel را ببینید — size, constraints, parent, etc.

## سخت

### ۵. dart:developer Timeline
```dart
import 'dart:developer' as developer;

Future<void> heavyOperation() async {
  developer.Timeline.startSync('heavy_operation');
    await Future.delayed(Duration(seconds: 2));
    developer.Timeline.finishSync();
}
```

### ۶. Memory snapshot
1. DevTools → Memory
2. `Take Heap Snapshot`
3. `Diff` با snapshot قبلی
4. `Retained Size` را ببینید — objectهای بزرگ

### ۷. debugPaintSizeEnabled
```dart
import 'package:flutter/rendering.dart';

debugPaintSizeEnabled = true;
debugPaintBaselinesEnabled = true;
debugPaintPointersEnabled = true;
```
