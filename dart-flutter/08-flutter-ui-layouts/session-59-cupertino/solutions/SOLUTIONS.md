# پاسخ تمرین‌های جلسه ۵۹

## آسان
```dart
import 'dart:io' show Platform;

if (Platform.isIOS) {
  print('iOS');
} else {
  print('Not iOS');
}

CupertinoButton(
  onPressed: () {},
  child: Text('Tap me'),
)
```

## متوسط
```dart
Widget buildAdaptiveButton() {
  if (Platform.isIOS) {
    return CupertinoButton.filled(onPressed: () {}, child: Text('Tap'));
  }
  return FilledButton(onPressed: () {}, child: Text('Tap'));
}

// Web safe
import 'package:flutter/foundation.dart' show kIsWeb;
if (!kIsWeb && Platform.isIOS) { /* iOS only */ }
```

## سخت
```dart
// Adaptive theme
ThemeData buildTheme() {
  if (Platform.isIOS) {
    return ThemeData(cupertinoOverrideTheme: CupertinoThemeData(...));
  }
  return ThemeData(colorScheme: ColorScheme.fromSeed(...));
}

// CupertinoApp for full iOS look
CupertinoApp(
  home: CupertinoPageScaffold(
    navigationBar: CupertinoNavigationBar(middle: Text('Title')),
    child: ...,
  ),
)
```
