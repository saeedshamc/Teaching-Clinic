# جلسه ۱۳۹ — Flutter Desktop (Windows/Linux/macOS)

## اهداف یادگیری
- فعال‌سازی desktop platforms
- `dart:io` روی desktop
- Window management و menu bar
- Platform-specific code
- Build و release برای desktop

## پیش‌نیازها
- جلسه ۱۳۸ (Flutter Web)
- آشنایی با `kIsWeb` و `defaultTargetPlatform`

## مدت زمان پیشنهادی
۶۰ دقیقه

## محتوای درس

### ۱. فعال‌سازی Desktop
```bash
flutter config --enable-windows-desktop
flutter config --enable-linux-desktop
flutter config --enable-macos-desktop
flutter create .   # platform folders ساخته می‌شوند
```

### ۲. Platform Detection
```dart
import 'package:flutter/foundation.dart';

if (defaultTargetPlatform == TargetPlatform.windows) { ... }
if (defaultTargetPlatform == TargetPlatform.linux) { ... }
if (defaultTargetPlatform == TargetPlatform.macOS) { ... }
```

### ۳. Window Management
```dart
import 'package:window_manager/window_manager.dart';

await windowManager.ensureInitialized();
WindowOptions windowOptions = const WindowOptions(
  size: Size(800, 600),
  center: true,
  title: 'My App',
);
windowManager.waitUntilReadyToShow(windowOptions, () async {
  await windowManager.show();
  await windowManager.focus();
});
```

### ۴. dart:io روی Desktop
برخلاف Web، `dart:io` روی desktop کار می‌کند:
```dart
import 'dart:io';
final file = File('data.txt');
await file.writeAsString('Hello');
```

### ۵. Build و Release
```bash
flutter build windows --release
flutter build linux --release
flutter build macos --release
```

خروجی در `build/windows/x64/runner/Release/` قرار می‌گیرد.

## کد نمونه
`lib/main.dart` یک اپ ساده با window management و platform detection است.

## خطاهای رایج
- `window_manager` نیاز به initialization دارد
- `dart:io` روی Web کار نمی‌کند (استفاده از conditional imports)
- macOS نیاز به Xcode و CocoaPods دارد

## جمع‌بندی
Flutter Desktop برای اپ‌های داخلی و ابزارهای productive عالی است. جلسه بعد: Adaptive UI.
