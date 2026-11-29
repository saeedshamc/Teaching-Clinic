# پاسخ تمرین‌های جلسه ۱۳۰

## آسان

### ۱. Home page test
```dart
testWidgets('shows home', (tester) async {
  await tester.pumpWidget(const MyApp());
  await tester.pumpAndSettle();
  expect(find.text('Home'), findsOneWidget);
});
```

### ۲. pumpAndSettle
```dart
await tester.tap(find.text('Navigate'));
await tester.pumpAndSettle(); // waits for all animations and async
```

## متوسط

### ۳. Navigation test
```dart
testWidgets('navigates to detail', (tester) async {
  await tester.pumpWidget(const MyApp());
  await tester.pumpAndSettle();
  await tester.tap(find.text('Item 1'));
  await tester.pumpAndSettle();
  expect(find.text('Detail'), findsOneWidget);
});
```

### ۴. pageBack
```dart
testWidgets('goes back', (tester) async {
  await tester.pumpWidget(const MyApp());
  await tester.pumpAndSettle();
  await tester.tap(find.text('Item 1'));
  await tester.pumpAndSettle();
  await tester.pageBack();
  await tester.pumpAndSettle();
  expect(find.text('Home'), findsOneWidget);
});
```

## سخت

### ۵. API call test
```dart
testWidgets('loads from API', (tester) async {
  await tester.pumpWidget(const MyApp());
  await tester.pumpAndSettle(const Duration(seconds: 10)); // wait for API
  expect(find.text('Loaded'), findsOneWidget);
});
```

### ۶. flutter drive
```bash
# test_driver/integration_test.dart
import 'package:integration_test/integration_test_driver.dart';

Future<void> main() => integrationDriver();

# Run:
flutter drive --driver=test_driver/integration_test.dart \
  --target=integration_test/app_test.dart
```

### ۷. Screenshot
```dart
import 'package:integration_test/integration_test.dart';

final binding = IntegrationTestWidgetsFlutterBinding.ensureInitialized();

await binding.takeScreenshot('home_screen');
```
