# پاسخ تمرین‌های جلسه ۱۲۸

## آسان

### ۱. multiply test
```dart
test('multiply returns product', () {
  expect(calc.multiply(3, 4), 12);
  expect(calc.multiply(0, 5), 0);
  expect(calc.multiply(-2, 3), -6);
});
```

### ۲. Item.total با quantity
```dart
test('item total with quantity', () {
  const item = Item('Apple', 1.50, 3);
  expect(item.total, 4.50);
});
```

## متوسط

### ۳. ShoppingCart group
```dart
group('ShoppingCart', () {
  late ShoppingCart cart;

  setUp(() {
    cart = ShoppingCart();
  });

  tearDown(() {
    cart.clear();
  });

  test('add item', () {
    cart.add(const Item('Apple', 1.50));
    expect(cart.itemCount, 1);
  });
});
```

### ۴. divide با منفی
```dart
test('divide with negative', () {
  expect(calc.divide(-10, 2), -5.0);
  expect(calc.divide(10, -2), -5.0);
  expect(calc.divide(-10, -2), 5.0);
});
```

## سخت

### ۵. BankAccount
```dart
class BankAccount {
  double _balance = 0;
  double get balance => _balance;

  void deposit(double amount) {
    if (amount <= 0) throw ArgumentError('Amount must be positive');
    _balance += amount;
  }

  void withdraw(double amount) {
    if (amount <= 0) throw ArgumentError('Amount must be positive');
    if (amount > _balance) throw StateError('Insufficient funds');
    _balance -= amount;
  }
}

// Tests:
test('deposit increases balance', () {
  final account = BankAccount();
  account.deposit(100);
  expect(account.balance, 100);
});

test('withdraw decreases balance', () {
  final account = BankAccount();
  account.deposit(100);
  account.withdraw(30);
  expect(account.balance, 70);
});

test('withdraw more than balance throws', () {
  final account = BankAccount();
  account.deposit(50);
  expect(() => account.withdraw(100), throwsStateError);
});
```

### ۶. Custom exception
```dart
class NetworkException implements Exception {
  final String message;
  NetworkException(this.message);
  @override
  String toString() => 'NetworkException: $message';
}

test('throws custom exception', () {
  expect(
    () => throw NetworkException('No connection'),
    throwsA(isA<NetworkException>()),
  );
});
```

### ۷. Async test
```dart
Future<User> fetchUser(int id) async {
  await Future.delayed(Duration(milliseconds: 10));
  return User(id: id, name: 'User $id');
}

test('fetchUser returns user', () async {
  final user = await fetchUser(1);
  expect(user.id, 1);
  expect(user.name, 'User 1');
});

test('fetchUser throws on invalid id', () async {
  await expectLater(
    fetchUser(-1),
    throwsA(isA<ArgumentError>()),
  );
});
```
