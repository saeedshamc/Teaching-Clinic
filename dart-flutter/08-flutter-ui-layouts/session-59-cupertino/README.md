# جلسه ۵۹ — Cupertino Widgets و Adaptive UI

## اهداف یادگیری
- Cupertino widgets — iOS-style components
- `CupertinoApp` vs `MaterialApp`
- Adaptive widgets — platform-aware UI
- `Platform.isIOS` checks
- Mix Material و Cupertino در یک اپ

## پیش‌نیازها
- جلسهٔ ۵۸ (Material 3)

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### Cupertino چیست؟
iOS-style widgets برای اپ‌هایی که native iOS look می‌خواهند — یا برای adaptive apps.

### CupertinoApp
```dart
CupertinoApp(
  title: 'My App',
  home: CupertinoPageScaffold(
    navigationBar: CupertinoNavigationBar(
      middle: Text('Title'),
    ),
    child: CupertinoListSection(
      children: [
        CupertinoListTile(title: Text('Item 1')),
        CupertinoListTile(title: Text('Item 2')),
      ],
    ),
  ),
)
```

### Adaptive widgets
```dart
import 'dart:io' show Platform;

Widget buildAdaptiveButton() {
  if (Platform.isIOS) {
    return CupertinoButton(child: Text('Tap me'), onPressed: () {});
  } else {
    return ElevatedButton(onPressed: () {}, child: Text('Tap me'));
  }
}
```

### Mix Material و Cupertino
```dart
MaterialApp(
  home: Scaffold(
    body: Column(children: [
      // Material widgets
      ElevatedButton(...),
      Card(...),
      // Cupertino widgets داخل Material
      CupertinoButton(...),
      CupertinoSwitch(...),
    ]),
  ),
)
```

### Platform detection
```dart
// dart:io — mobile/desktop only (نه web)
import 'dart:io' show Platform;
Platform.isIOS; Platform.isAndroid; Platform.isWindows;

// kIsWeb برای web check
import 'package:flutter/foundation.dart' show kIsWeb;
if (kIsWeb) { /* web */ }
```

## کد مهم

`lib/main.dart` — Cupertino widgets + adaptive demos.

## خطاهای رایج
- `Platform.isIOS` در web → crash (dart:io not available)
- `CupertinoApp` بدون `CupertinoPageScaffold` → layout issues
- Mix کردن بدون theme consistency → ugly UI
- فراموش کردن `kIsWeb` check برای web compatibility

## جمع‌بندی
- Cupertino برای iOS-style widgets
- Adaptive برای platform-aware UI
- Mix Material و Cupertino در یک اپ
- `Platform.isX` برای platform detection
- `kIsWeb` برای web compatibility

**جلسهٔ بعد:** Responsive Design.
