# پاسخ تمرین‌های جلسه ۵۱

## آسان
```yaml
# pubspec.yaml
dependencies:
  flutter:
    sdk: flutter
  http: ^1.2.0        # HTTP client
  shared_preferences: ^2.3.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^6.0.0
```

## متوسط
```dart
// lib/
//   main.dart      → runApp
//   app.dart       → MaterialApp
//   screens/       → HomeScreen, ProfileScreen
//   widgets/       → ProductCard, StatRow
//   models/        → Product, User
//   services/      → ApiService, StorageService
```

## سخت
```yaml
flutter:
  assets:
    - assets/images/logo.png
    - assets/data/config.json
  fonts:
    - family: MyFont
      fonts:
        - asset: assets/fonts/MyFont-Regular.ttf
```

```bash
flutter pub get    # بعد از تغییر pubspec
flutter pub outdated # بررسی versionهای جدید
```
