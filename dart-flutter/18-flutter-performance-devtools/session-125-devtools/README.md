# جلسه ۱۲۵ — Flutter DevTools و Debugging

## اهداف یادگیری
- DevTools tabs: Flutter Inspector, Performance, Memory, Network, Logging
- Widget rebuild tracking
- Performance overlay و frame rendering
- Debug banner و hot reload/restart
- `dart:developer` و `Timeline`

## پیش‌نیازها
- جلسات Flutter basics

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### DevTools چیست؟
ابزار گرافیکی برای inspect و debug اپ Flutter — همراه Flutter SDK می‌آید.

### اجرا
```bash
flutter run
# در کنسول b را بزنید برای DevTools
# یا:
flutter run --devtools-server-uri
# یا مستقیم:
flutter pub global run devtools
```

### Tabs مهم

#### Flutter Inspector
- Widget tree hierarchy
- Select widget برای دیدن properties
- `Rebuild Rainbow` برای دیدن rebuildها
- `Show guidelines` برای layout debugging

#### Performance
- Frame rendering chart (UI vs Raster thread)
- `Performance Overlay` در اپ
- Shader compilation jank detection

#### Memory
- Memory allocation chart
- Snapshot برای leak detection
- `Allocation profile`

#### Network
- HTTP requests و responses
- Headers و timing

#### Logging
- `print` و `debugPrint` output
- `dart:developer` log

### Widget Rebuild Tracking
```dart
class MyWidget extends StatefulWidget { ... }

// در build:
setState(() => _counter++); // فقط این widget rebuild می‌شود
```

برای دیدن rebuildها:
1. DevTools → Flutter Inspector
2. `Rebuild Rainbow` را فعال کنید
3. رنگ‌ها نشان می‌دهند کدام widget rebuild شده

### Performance Overlay
```dart
MaterialApp(
  showPerformanceOverlay: true, // فقط debug
  home: MyHomePage(),
);
```
نوار بالای صفحه:
- سبز = UI thread frames
- قرمز = Raster thread frames
- هر دو باید زیر 16ms بمانند (60fps)

### Frame Debugging
```dart
void main() {
  debugProfilePaintsEnabled = true;
  debugPaintSizeEnabled = true;
  runApp(MyApp());
}
```

### dart:developer
```dart
import 'dart:developer' as developer;

developer.log('Custom message', name: 'my_app');
developer.Timeline.startSync('operation');
await heavyOperation();
developer.Timeline.finishSync();
```

### common_assertions
```dart
// فقط در debug
debugPrint('Debug only: $value');
assert(condition, 'Message'); // throw در debug اگر false
```

## خطاهای رایج
- `print` در production → کند و memory leak
- `setState` در `build` → infinite rebuild
- `PerformanceOverlay` در release → overhead
- فراموش کردن `dispose` برای controllers → memory leak

## کد این جلسه
`lib/main.dart` یک اپ با counter و rebuild tracking demo می‌سازد.

## جمع‌بندی
- DevTools برای inspect, performance, memory, network
- Performance Overlay برای frame debugging
- Rebuild Rainbow برای widget rebuild tracking
- `dart:developer` برای custom logging
- `debugPrint` به‌جای `print` در production code

**جلسه بعد:** جلسه ۱۲۶ — Performance Optimization.
