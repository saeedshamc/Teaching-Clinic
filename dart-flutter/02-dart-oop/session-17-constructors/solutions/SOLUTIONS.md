# پاسخ تمرین‌های جلسه ۱۷

## آسان
```dart
class Rectangle {
  double width, height;
  Rectangle(this.width, this.height);
  Rectangle.square(double side) : width = side, height = side;
}

class Person {
  String first, last;
  String get fullName => '$first $last';
}
```

## متوسط
```dart
class BankAccount {
  double _balance;
  BankAccount(this._balance);
  double get balance => _balance;
  set balance(double v) { if (v >= 0) _balance = v; }
}

class Person {
  final String name;
  final int age;
  Person(String rawName, int birthYear)
      : name = rawName.trim(),
        age = DateTime.now().year - birthYear;
}
```

## سخت
```dart
class Temperature {
  double _celsius;
  Temperature(this._celsius);
  double get fahrenheit => _celsius * 9 / 5 + 32;
  set fahrenheit(double f) { _celsius = (f - 32) * 5 / 9; }
}

class Item {
  final int price;
  Item(this.price) : assert(price >= 0, 'price must be >= 0');
}
```
