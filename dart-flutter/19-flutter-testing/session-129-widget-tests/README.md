# جلسه ۱۲۹ — Widget Testing

## اهداف یادگیری
- `testWidgets` و `WidgetTester`
- `pumpWidget` برای render widget
- `find` برای پیدا کردن widgetها
- `tap` و `enterText` برای interaction
- `expect` با widget matchers
- `pumpAndSettle` برای async operations

## پیش‌نیازها
- جلسه ۱۲۸ (Unit Tests)
- آشنایی با Flutter widgets

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Widget Test چیست؟
تست که widget را واقعاً render می‌کند و interaction را شبیه‌سازی می‌کند — بدون نیاز به device.

### ساختار پایه
```dart
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('counter increments', (WidgetTester tester) async {
    // Build widget
    await tester.pumpWidget(const MyApp());

    // Verify initial state
    expect(find.text('0'), findsOneWidget);

    // Tap button
    await tester.tap(find.byIcon(Icons.add));
    await tester.pump(); // rebuild

    // Verify new state
    expect(find.text('1'), findsOneWidget);
  });
}
```

### finders مهم
```dart
find.text('Hello')                    // by text
find.byType(ElevatedButton)           // by widget type
find.byIcon(Icons.add)                // by icon
find.byKey(Key('submit'))             // by key
find.byWidgetPredicate((w) => w is Text && w.data == 'Hi')
find.descendant(of: find.byType(Card), matching: find.text('Title'))
find.ancestor(of: find.text('Hi'), matching: find.byType(Column))
```

### Interaction
```dart
testWidgets('form submission', (tester) async {
  await tester.pumpWidget(MyApp());

  // Enter text
  await tester.enterText(find.byType(TextField), 'test@example.com');

  // Tap button
  await tester.tap(find.text('Submit'));
  await tester.pumpAndSettle(); // wait for animations/async

  // Verify
  expect(find.text('Success'), findsOneWidget);
});
```

### pump و pumpAndSettle
```dart
await tester.pump();           // rebuild once
tester.pump(Duration(seconds: 1)); // advance time
tester.pumpAndSettle();        // pump until no more frames
```

### Scroll testing
```dart
await tester.drag(find.byType(ListView), Offset(0, -300));
await tester.pumpAndSettle();
```

### Testing dialogs
```dart
await tester.tap(find.text('Delete'));
await tester.pumpAndSettle();
expect(find.byType(AlertDialog), findsOneWidget);
await tester.tap(find.text('Confirm'));
await tester.pumpAndSettle();
```

## خطاهای رایج
- فراموش کردن `await tester.pump()` بعد از interaction
- `pumpAndSettle` با animation بی‌نهایت → timeout
- تست کردن pixel-perfect → fragile
- `find.text` برای متن‌های dynamic → از `find.byKey` استفاده کنید

## کد این جلسه
`lib/main.dart` یک counter app + `test/widget_test.dart` تست‌های کامل است.

## جمع‌بندی
- `testWidgets` برای widget tests
- `pumpWidget` برای render
- `find` برای locate widget
- `tap`, `enterText`, `drag` برای interaction
- `pump`/`pumpAndSettle` برای rebuild

**جلسه بعد:** جلسه ۱۳۰ — Integration Tests.
