# جلسه ۱۳۰ — Integration Tests

## اهداف یادگیری
- `integration_test` package
- `IntegrationTestWidgetsFlutterBinding`
- تست روی device/emulator واقعی
- تست کردن navigation بین صفحات
- تست کردن API calls واقعی
- `flutter drive` و `flutter test integration_test/`

## پیش‌نیازها
- جلسات ۱۲۸–۱۲۹ (Unit/Widget tests)
- Android Emulator یا device واقعی

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Integration Test چیست؟
تست که کل اپ را روی device/emulator واقعی اجرا می‌کند — شامل navigation، platform channels، و real I/O.

### Setup
```yaml
# pubspec.yaml
dev_dependencies:
  integration_test:
    sdk: flutter
  flutter_test:
    sdk: flutter
```

### ساختار
```
integration_test/
  app_test.dart        # integration tests
```

### Basic Integration Test
```dart
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';
import 'package:my_app/main.dart';

void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();

  group('App Integration', () {
    testWidgets('app launches and shows home', (tester) async {
      await tester.pumpWidget(const MyApp());
      await tester.pumpAndSettle();

      expect(find.text('Home'), findsOneWidget);
    });

    testWidgets('navigate to details', (tester) async {
      await tester.pumpWidget(const MyApp());
      await tester.pumpAndSettle();

      await tester.tap(find.text('Item 1'));
      await tester.pumpAndSettle();

      expect(find.text('Details'), findsOneWidget);
    });
  });
}
```

### اجرا
```bash
# روی emulator/device متصل
flutter test integration_test/

# یا با flutter drive (legacy)
flutter drive --driver=test_driver/integration_test.dart --target=integration_test/app_test.dart
```

### Testing Navigation
```dart
testWidgets('full navigation flow', (tester) async {
  await tester.pumpWidget(const MyApp());
  await tester.pumpAndSettle();

  // Home → List
  await tester.tap(find.text('Products'));
  await tester.pumpAndSettle();
  expect(find.text('Product List'), findsOneWidget);

  // List → Detail
  await tester.tap(find.text('Product 1'));
  await tester.pumpAndSettle();
  expect(find.text('Product Detail'), findsOneWidget);

  // Back
  await tester.pageBack();
  await tester.pumpAndSettle();
  expect(find.text('Product List'), findsOneWidget);
});
```

### Testing با Real API
```dart
testWidgets('loads data from API', (tester) async {
  await tester.pumpWidget(const MyApp());
  await tester.pumpAndSettle();

  // Wait for API call
  await tester.pumpAndSettle(const Duration(seconds: 5));

  expect(find.text('Loaded'), findsOneWidget);
});
```

## خطاهای رایج
- `pumpAndSettle` با animation بی‌نهایت → timeout
- integration test نیاز به device/emulator دارد — روی CI باید emulator داشته باشید
- تست کردن pixel-perfect → fragile
- فراموش کردن `IntegrationTestWidgetsFlutterBinding.ensureInitialized()`

## کد این جلسه
`lib/main.dart` یک app ساده + `integration_test/app_test.dart` تست navigation.

## جمع‌بندی
- `integration_test` برای real device testing
- `IntegrationTestWidgetsFlutterBinding.ensureInitialized()`
- `flutter test integration_test/` برای اجرا
- مناسب برای E2E و regression testing

**جلسه بعد:** جلسه ۱۳۱ — Golden Tests.
