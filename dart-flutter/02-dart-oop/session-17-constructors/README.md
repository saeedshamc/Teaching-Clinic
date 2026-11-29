# جلسه ۱۷ — سازنده‌ها و Encapsulation در Dart

## اهداف یادگیری
- انواع constructor را بشناسید
- named/optional parameters را استفاده کنید
- encapsulation با `private` و getter/setter را بفهمید

## پیش‌نیازها
- جلسهٔ ۱۶

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### انواع constructor
```dart
class Point {
  final int x, y;
  Point(this.x, this.y);                          // basic
  Point.origin() : x = 0, y = 0;                  // named
  Point.fromList(List<int> coords) : x = coords[0], y = coords[1];
}
```

### initializer list
```dart
class Person {
  final String name;
  final int age;
  Person(String name, int birthYear)
      : name = name.trim(),
        age = DateTime.now().year - birthYear;
}
```

### Encapsulation
```dart
class BankAccount {
  double _balance;   // private — فقط داخل class
  BankAccount(this._balance);

  double get balance => _balance;         // getter
  set balance(double v) {                  // setter با validation
    if (v >= 0) _balance = v;
  }

  void deposit(double amount) => _balance += amount;
}
```

## کد مهم

`src/main.dart` — constructorهای مختلف + encapsulation.

## خطاهای رایج
- `_field` خارج از class → compile error (private است)
- setter بدون validation → encapsulation نقض می‌شود
- `final` را در setter تغییر دادن → error

## جمع‌بندی
- `ClassName(...)` positional، `ClassName.name(...)` named
- `: field = value` initializer list
- `_private` برای encapsulation
- `get`/`set` برای controlled access

**جلسهٔ بعد:** ارث‌بری.
