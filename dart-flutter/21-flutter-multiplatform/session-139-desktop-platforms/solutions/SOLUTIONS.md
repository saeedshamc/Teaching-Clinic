# پاسخ تمرین‌های جلسه ۱۳۹

## آسان

### ۱. window_manager
```yaml
dependencies:
  window_manager: ^0.4.0
```
```dart
await windowManager.ensureInitialized();
WindowOptions windowOptions = const WindowOptions(size: Size(800, 600));
windowManager.waitUntilReadyToShow(windowOptions, () async {
  await windowManager.show();
  await windowManager.focus();
});
```

### ۲. dart:io
```dart
import 'dart:io';
final file = File('data.txt');
await file.writeAsString('Hello Desktop');
final content = await file.readAsString();
print(content);
```

## متوسط

### ۳. Conditional imports
`lib/file_helper.dart`:
```dart
export 'file_helper_stub.dart'
    if (dart.library.io) 'file_helper_io.dart'
    if (dart.library.html) 'file_helper_web.dart';
```

### ۴. Build windows
```bash
flutter build windows --release
# خروجی: build/windows/x64/runner/Release/
```

## سخت

### ۵. System tray
```dart
import 'package:tray_manager/tray_manager.dart';
await trayManager.setIcon('assets/icon.ico');
```

### ۶. Multi-window
```dart
// هر window یک Flutter engine جداگانه دارد
// از window_manager برای مدیریت استفاده کنید
```
