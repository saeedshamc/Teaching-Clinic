# جلسه ۱۲۲ — ساخت پکیج و پلاگین Flutter

## اهداف یادگیری
- تفاوت package و plugin
- ساختار یک Flutter package
- ساختار یک Flutter plugin (با native code)
- `flutter create --template=package` و `--template=plugin`
- انتشار روی pub.dev

## پیش‌نیازها
- جلسات ۱۱۹–۱۲۱ (Native integration)

## مدت زمان پیشنهادی
۵۵ دقیقه

## درس

### Package vs Plugin
| نوع | native code | مثال |
|---|---|---|
| Package | خیر | `http`, `intl`, `provider` |
| Plugin | بله | `camera`, `geolocator`, `shared_preferences` |

### ساخت Package
```bash
flutter create --template=package my_package
cd my_package
```
ساختار:
```
my_package/
├── lib/
│   ├── my_package.dart      # public API
│   └── src/                 # internal files
│       └── calculator.dart
├── test/
│   └── my_package_test.dart
├── pubspec.yaml
└── CHANGELOG.md
```

### public API
```dart
// lib/my_package.dart
library my_package;

export 'src/calculator.dart';
export 'src/formatter.dart';
```

```dart
// lib/src/calculator.dart
class Calculator {
  int add(int a, int b) => a + b;
  int subtract(int a, int b) => a - b;
  double divide(double a, double b) {
    if (b == 0) throw ArgumentError('Division by zero');
    return a / b;
  }
}
```

### ساخت Plugin
```bash
flutter create --template=plugin --platforms=android,ios my_plugin
cd my_plugin
```
ساختار:
```
my_plugin/
├── lib/
│   └── my_plugin.dart
├── android/
│   └── src/main/kotlin/.../MyPlugin.kt
├── ios/
│   └── Classes/
│       └── MyPlugin.swift
├── pubspec.yaml
└── example/               # demo app
    └── lib/main.dart
```

### Plugin Dart side
```dart
import 'package:flutter/services.dart';

class MyPlugin {
  static const _channel = MethodChannel('com.example/my_plugin');

  static Future<String> getPlatformVersion() async {
    try {
      return await _channel.invokeMethod('getPlatformVersion') ?? 'unknown';
    } on MissingPluginException {
      return 'not supported';
    }
  }
}
```

### Plugin Android side (Kotlin)
```kotlin
class MyPlugin : FlutterPlugin, MethodCallHandler {
  private lateinit var channel: MethodChannel

  override fun onAttachedToEngine(binding: FlutterPlugin.FlutterPluginBinding) {
    channel = MethodChannel(binding.binaryMessenger, "com.example/my_plugin")
    channel.setMethodCallHandler(this)
  }

  override fun onMethodCall(call: MethodCall, result: Result) {
    when (call.method) {
      "getPlatformVersion" -> result.success("Android ${Build.VERSION.RELEASE}")
      else -> result.notImplemented()
    }
  }

  override fun onDetachedFromEngine(binding: FlutterPlugin.FlutterPluginBinding) {
    channel.setMethodCallHandler(null)
  }
}
```

### Plugin iOS side (Swift)
```swift
public class MyPlugin: NSObject, FlutterPlugin {
  public static func register(with registrar: FlutterPluginRegistrar) {
    let channel = FlutterMethodChannel(
      name: "com.example/my_plugin",
      binaryMessenger: registrar.messenger()
    )
    let instance = MyPlugin()
    registrar.addMethodCallDelegate(instance, channel: channel)
  }

  public func handle(_ call: FlutterMethodCall, result: @escaping FlutterResult) {
    switch call.method {
    case "getPlatformVersion":
      result("iOS \(UIDevice.current.systemVersion)")
    default:
      result(FlutterMethodNotImplemented)
    }
  }
}
```

### pubspec.yaml برای plugin
```yaml
name: my_plugin
description: A Flutter plugin for native features
dependencies:
  flutter:
    sdk: flutter
flutter:
  plugin:
    platforms:
      android:
        package: com.example.my_plugin
        pluginClass: MyPlugin
      ios:
        pluginClass: MyPlugin
```

### انتشار روی pub.dev
```bash
# ۱. pubspec.yaml را کامل کنید
# ۲. CHANGELOG.md
# ۳. LICENSE
# ۴. dart pub publish --dry-run
dart pub publish
```

## خطاهای رایج
- فراموش کردن `export` در `lib/my_package.dart` → API در دسترس نیست
- `pluginClass` در pubspec با نام Kotlin class یکی نیست → plugin load نمی‌شود
- `example/` app را در package نگه نداشتن → test نمی‌توانید بزنید
- version در pubspec با CHANGELOG ناسازگار → publish fail

## کد این جلسه
`lib/main.dart` یک demo از یک utility package ساده (متن فارسی + تاریخ) می‌سازد.

## جمع‌بندی
- Package = Dart only، Plugin = Dart + native
- `flutter create --template=package/plugin`
- `export` برای public API
- `example/` برای تست plugin

**جلسه بعد:** جلسه ۱۲۳ — پروژهٔ capstone Native Integration.
