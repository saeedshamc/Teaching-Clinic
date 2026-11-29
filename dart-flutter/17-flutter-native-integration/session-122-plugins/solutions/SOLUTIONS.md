# پاسخ تمرین‌های جلسه ۱۲۲

## آسان

### ۱. Calculator package
```bash
flutter create --template=package my_calculator
cd my_calculator
```
`lib/src/calculator.dart`:
```dart
class Calculator {
  int add(int a, int b) => a + b;
  int subtract(int a, int b) => a - b;
  double divide(double a, double b) {
    if (b == 0) throw ArgumentError('Division by zero');
    return a / b;
  }
}
```
`lib/my_calculator.dart`:
```dart
export 'src/calculator.dart';
```
`test/my_calculator_test.dart`:
```dart
import 'package:flutter_test/flutter_test.dart';
import 'package:my_calculator/my_calculator.dart';

void main() {
  test('add', () {
    final calc = Calculator();
    expect(calc.add(2, 3), 5);
  });
}
```

### ۲. ساختار package
`flutter create --template=package` ساختار زیر را می‌سازد:
```
my_package/
├── lib/
│   ├── my_package.dart
│   └── src/
├── test/
├── pubspec.yaml
└── README.md
```

## متوسط

### ۳. Plugin ساده
```bash
flutter create --template=plugin --platforms=android,ios device_info
```
Dart side (`lib/device_info.dart`):
```dart
import 'package:flutter/services.dart';
class DeviceInfo {
  static const _channel = MethodChannel('com.example/device_info');
  static Future<String> getPlatformVersion() async {
    return await _channel.invokeMethod('getPlatformVersion') ?? 'unknown';
  }
}
```
Kotlin (`android/src/main/kotlin/.../DeviceInfoPlugin.kt`):
```kotlin
class DeviceInfoPlugin : FlutterPlugin, MethodCallHandler {
  override fun onAttachedToEngine(binding: FlutterPlugin.FlutterPluginBinding) {
    MethodChannel(binding.binaryMessenger, "com.example/device_info")
      .setMethodCallHandler(this)
  }
  override fun onMethodCall(call: MethodCall, result: Result) {
    if (call.method == "getPlatformVersion") {
      result.success("Android ${Build.VERSION.RELEASE}")
    } else {
      result.notImplemented()
    }
  }
}
```
Swift (`ios/Classes/DeviceInfoPlugin.swift`):
```swift
public class DeviceInfoPlugin: NSObject, FlutterPlugin {
  public static func register(with registrar: FlutterPluginRegistrar) {
    let channel = FlutterMethodChannel(name: "com.example/device_info", binaryMessenger: registrar.messenger())
    registrar.addMethodCallDelegate(DeviceInfoPlugin(), channel: channel)
  }
  public func handle(_ call: FlutterMethodCall, result: @escaping FlutterResult) {
    if call.method == "getPlatformVersion" {
      result("iOS \(UIDevice.current.systemVersion)")
    } else {
      result(FlutterMethodNotImplemented)
    }
  }
}
```

### ۴. example app
```bash
cd device_info/example
flutter run
```
`example/lib/main.dart`:
```dart
import 'package:device_info/device_info.dart';
import 'package:flutter/material.dart';

void main() => runApp(MyApp());
class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) => MaterialApp(
    home: Scaffold(
      body: Center(
        child: FutureBuilder<String>(
          future: DeviceInfo.getPlatformVersion(),
          builder: (context, snapshot) =>
            Text(snapshot.data ?? 'Loading...'),
        ),
      ),
    ),
  );
}
```

## سخت

### ۵. Package با MethodChannel + EventChannel
```dart
class SensorPlugin {
  static const _method = MethodChannel('com.example/sensor');
  static const _events = EventChannel('com.example/sensor_events');

  static Future<void> start() => _method.invokeMethod('start');
  static Future<void> stop() => _method.invokeMethod('stop');
  static Stream<List<double>> get stream =>
    _events.receiveBroadcastStream().map((e) => (e as List).cast<double>());
}
```

### ۶. pubspec کامل
```yaml
flutter:
  plugin:
    platforms:
      android:
        package: com.example.my_plugin
        pluginClass: MyPlugin
      ios:
        pluginClass: MyPlugin
      web:
        pluginClass: MyPluginWeb
        fileName: my_plugin_web.dart
      windows:
        pluginClass: MyPluginWindows
      macos:
        pluginClass: MyPluginMacOS
      linux:
        pluginClass: MyPluginLinux
```

### ۷. Publish dry run
```bash
# pubspec.yaml را کامل کنید
dart pub publish --dry-run
# اگر OK بود:
dart pub publish
```
