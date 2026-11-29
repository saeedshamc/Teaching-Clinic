# پاسخ تمرین‌های جلسه ۱۲۹

## آسان

### ۱. Initial state
```dart
testWidgets('shows initial count', (tester) async {
  await tester.pumpWidget(const WidgetTestApp());
  expect(find.text('0'), findsOneWidget);
});
```

### ۲. Increment
```dart
testWidgets('increments on tap', (tester) async {
  await tester.pumpWidget(const WidgetTestApp());
  await tester.tap(find.byIcon(Icons.add));
  await tester.pump();
  expect(find.text('1'), findsOneWidget);
});
```

## متوسط

### ۳. Multiple taps
```dart
testWidgets('increments multiple times', (tester) async {
  await tester.pumpWidget(const WidgetTestApp());
  for (int i = 0; i < 5; i++) {
    await tester.tap(find.byIcon(Icons.add));
    await tester.pump();
  }
  expect(find.text('5'), findsOneWidget);
});
```

### ۴. FABs exist
```dart
testWidgets('has increment and decrement buttons', (tester) async {
  await tester.pumpWidget(const WidgetTestApp());
  expect(find.byIcon(Icons.add), findsOneWidget);
  expect(find.byIcon(Icons.remove), findsOneWidget);
});
```

## سخت

### ۵. Login form
```dart
// lib/login_page.dart
testWidgets('login form submits', (tester) async {
  await tester.pumpWidget(MaterialApp(home: LoginPage()));

  await tester.enterText(find.byKey(Key('email')), 'test@test.com');
  await tester.enterText(find.byKey(Key('password')), '123456');
  await tester.tap(find.text('Login'));
  await tester.pumpAndSettle();

  expect(find.text('Welcome'), findsOneWidget);
});
```

### ۶. byKey
```dart
// در widget:
TextField(key: Key('email'), ...)
ElevatedButton(key: Key('submit'), ...)

// در test:
await tester.enterText(find.byKey(Key('email')), 'test');
await tester.tap(find.byKey(Key('submit')));
```

### ۷. pumpAndSettle
```dart
testWidgets('animation completes', (tester) async {
  await tester.pumpWidget(MyApp());
  await tester.tap(find.text('Animate'));
  await tester.pumpAndSettle(); // wait for all animations
  expect(find.byType(AnimatedContainer), findsOneWidget);
});
```
