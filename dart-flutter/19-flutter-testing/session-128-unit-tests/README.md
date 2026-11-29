# جلسه ۱۲۸ — Unit Testing

## اهداف یادگیری
- `test()` و `group()` در flutter_test
- `expect()` و matchers
- تست کردن توابع خالص Dart
- تست کردن کلاس‌ها و state
- AAA pattern (Arrange, Act, Assert)
- `setUp` و `tearDown`

## پیش‌نیازها
- آشنایی با Dart پایه

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### چرا Unit Test؟
- مطمئن شویم کد درست کار می‌کند
- از regression جلوگیری می‌کنیم
- refactor با confidence

### ساختار پایه
```dart
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('adds two numbers', () {
    expect(1 + 1, 2);
  });
}
```

اجرای تست:
```bash
flutter test
flutter test test/unit_test.dart
flutter test --name "adds two"
```

### Matchers مهم
```dart
test('matchers', () {
  expect(2 + 2, equals(4));
  expect(5, greaterThan(3));
  expect('hello', contains('ell'));
  expect([1, 2, 3], containsAll([1, 3]));
  expect([1, 2, 3], hasLength(3));
  expect(null, isNull);
  expect(true, isTrue);
  expect(() => throw Exception(), throwsA(isA<Exception>()));
});
```

### AAA Pattern
```dart
test('calculate total', () {
  // Arrange
  final cart = ShoppingCart();
  cart.add(Item('Apple', 1.50));
  cart.add(Item('Banana', 0.75));

  // Act
  final total = cart.total;

  // Assert
  expect(total, 2.25);
});
```

### تست کردن کلاس
```dart
class Calculator {
  int add(int a, int b) => a + b;
  int subtract(int a, int b) => a - b;
  double divide(double a, double b) {
    if (b == 0) throw ArgumentError('Division by zero');
    return a / b;
  }
}

void main() {
  group('Calculator', () {
    late Calculator calc;

    setUp(() {
      calc = Calculator();
    });

    test('add returns sum', () {
      expect(calc.add(2, 3), 5);
    });

    test('subtract returns difference', () {
      expect(calc.subtract(10, 4), 6);
    });

    test('divide by zero throws', () {
      expect(() => calc.divide(10, 0), throwsArgumentError);
    });
  });
}
```

### تست کردن Async
```dart
test('fetch user', () async {
  final user = await fetchUser(1);
  expect(user.name, isNotEmpty);
  expect(user.id, 1);
});

test('throws on error', () async {
  await expectLater(
    fetchUser(999),
    throwsA(isA<NotFoundException>()),
  );
});
```

### setUp و tearDown
```dart
void main() {
  late Database db;

  setUp(() async {
    db = await Database.open();
  });

  tearDown(() async {
    await db.close();
  });

  test('insert user', () async {
    await db.insert(User(name: 'Ali'));
    expect(await db.count(), 1);
  });
}
```

## خطاهای رایج
- تست کردن implementation به‌جای behavior
- تست‌های dependent به ترتیب اجرا
- forget کردن `await` برای async tests
- test files در `test/` نباید import Flutter widgets باشند (برای unit tests)

## کد این جلسه
`lib/main.dart` شامل کلاس‌های قابل تست + `test/unit_test.dart` تست‌های کامل است.

## جمع‌بندی
- `test()` برای هر سناریو
- `group()` برای دسته‌بندی
- `expect()` با matchers قدرتمند
- AAA pattern برای خوانایی
- `setUp`/`tearDown` برای آماده‌سازی

**جلسه بعد:** جلسه ۱۲۹ — Widget Tests.
