# جلسه ۴۸ — معرفی Flutter و معماری Widget Tree

## اهداف یادگیری
- Flutter چیست و چه مشکلی حل می‌کند
- معماری Flutter: Engine + Framework
- Widget Tree چیست
- `runApp` و `MaterialApp`
- ساختار پروژهٔ Flutter

## پیش‌نیازها
- جلسات ۱–۴۷ (کل بخش Dart)

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Flutter چیست؟
Flutter فریم‌ورک UI گوگل برای ساخت اپ‌های native روی موبایل، وب و دسکتاپ از یک codebase واحد است. زبان آن Dart است.

### معماری
```
┌─────────────────────────────────┐
│   Your App (Dart code)          │
├─────────────────────────────────┤
│   Flutter Framework             │
│   (widgets, rendering, gestures)│
├─────────────────────────────────┤
│   Flutter Engine (C++)          │
│   (Skia/Impeller, Dart runtime) │
├─────────────────────────────────┤
│   Platform Embedders            │
│   (Android, iOS, Web, Desktop)  │
└─────────────────────────────────┘
```

### Widget Tree
همه‌چیز در Flutter یک Widget است — حتی layout و padding. Widgetها یک درخت می‌سازند:

```dart
runApp(MyApp());
// MyApp → MaterialApp → Scaffold → Column → [Text, Button]
```

### اولین اپ
```dart
import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'My App',
      home: Scaffold(
        appBar: AppBar(title: const Text('Hello Flutter')),
        body: const Center(
          child: Text('Welcome to Flutter!'),
        ),
      ),
    );
  }
}
```

### ساختار پروژه
```
my_app/
├── lib/
│   ├── main.dart          # نقطهٔ ورود
│   └── ...
├── test/
│   └── widget_test.dart
├── pubspec.yaml           # dependencies و metadata
├── analysis_options.yaml  # lint rules
└── android/, ios/, ...    # platform folders
```

## ساخت و اجرا
```bash
flutter create .        # اگر پروژه ساخته نشده
flutter pub get         # نصب dependencies
flutter run             # اجرا
flutter analyze         # بررسی کد
```

## کد مهم

`lib/main.dart` — اولین اپ Flutter با Widget Tree توضیح‌داده‌شده.

## خطاهای رایج
- فراموش کردن `runApp` → اپ اجرا نمی‌شود
- `const` فراموش شده → performance warning
- `MaterialApp` بدون `Scaffold` → layout خراب
- `key` parameter در constructors جدید

## جمع‌بندی
- Flutter = Framework (Dart) + Engine (C++)
- همه‌چیز Widget است — درختی از Widgetها
- `runApp` → `MaterialApp` → `Scaffold` → content
- `flutter create` برای ساخت پروژه

**جلسهٔ بعد:** StatelessWidget.
