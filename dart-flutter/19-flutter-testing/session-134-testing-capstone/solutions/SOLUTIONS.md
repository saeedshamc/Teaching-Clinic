# پاسخ تمرین‌های جلسه ۱۳۴

## آسان

### ۱. copyWith test
```dart
test('copyWith changes title', () {
  const expense = Expense(id: '1', title: 'Old', amount: 10, category: 'Food', date: someDate);
  final updated = expense.copyWith(title: 'New');
  expect(updated.title, 'New');
  expect(updated.amount, 10);
});
```

### ۲. getByCategory test
```dart
test('getByCategory filters', () async {
  when(() => mockRepo.getByCategory('Food')).thenAnswer((_) async => [
    Expense(id: '1', title: 'Lunch', amount: 10, category: 'Food', date: DateTime.now()),
  ]);
  final food = await service.getByCategory('Food');
  expect(food.length, 1);
  expect(food.first.category, 'Food');
});
```

## متوسط

### ۳. Widget test
```dart
testWidgets('ExpensePage shows expenses', (tester) async {
  await tester.pumpWidget(const ExpenseApp());
  await tester.pumpAndSettle();
  expect(find.text('Expenses'), findsOneWidget);
  expect(find.text('Total'), findsOneWidget);
});
```

### ۴. Mock test
```dart
test('addExpense calls repository', () async {
  when(() => mockRepo.add(any())).thenAnswer((_) async {});
  await service.addExpense(testExpense);
  verify(() => mockRepo.add(any())).called(1);
});
```

## سخت

### ۵. Golden test
```dart
testWidgets('ExpenseCard golden', (tester) async {
  await tester.pumpWidget(MaterialApp(
    home: Scaffold(body: ExpenseCard(expense: testExpense)),
  ));
  await expectLater(find.byType(ExpenseCard),
    matchesGoldenFile('goldens/expense_card.png'));
});
```

### ۶. Coverage
```bash
flutter test --coverage
# coverage/lcov.info را با lcov یا codecov بررسی کنید
```

### ۷. CI
```yaml
# GitHub Actions
- name: Analyze
  run: flutter analyze --fatal-infos
- name: Test
  run: flutter test --coverage
- name: Upload coverage
  uses: codecov/codecov-action@v3
```
