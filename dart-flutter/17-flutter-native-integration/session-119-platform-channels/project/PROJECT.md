# پروژه جلسه ۱۱۹ — Native Bridge

## صورت پروژه
یک اپ بسازید که:
1. `MethodChannel` برای `getBatteryLevel` — Kotlin/Swift side بنویسید
2. `MethodChannel` برای `getDeviceInfo` (model, OS version)
3. `EventChannel` برای `accelerometer` stream
4. همه را در UI نمایش دهید با fallback برای web
5. Error handling برای `MissingPluginException`

## ساختار
```
lib/main.dart          # Flutter side
android/app/src/main/kotlin/.../MainActivity.kt  # Kotlin side
ios/Runner/AppDelegate.swift                     # Swift side
```

## نکات
- `WidgetsFlutterBinding.ensureInitialized()` در main
- `MissingPluginException` در web/desktop رخ می‌دهد
- `EventChannel` باید `StreamHandler` را در native پیاده کند
