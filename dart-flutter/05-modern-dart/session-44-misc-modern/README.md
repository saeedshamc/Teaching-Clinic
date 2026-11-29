# جلسه ۴۴ — Misc Modern Dart

## اهداف یادگیری
- `late` keyword برای lazy initialization
- `required` named parameters (مرور)
- Collection `for`/`if` در literals (مرور)
- `super parameters` در constructors
- `private named parameters` در Dart 3.10+

## پیش‌نیازها
- فازهای ۱ و ۲
- جلسه‌های ۳۹–۴۳

## مدت زمان پیشنهادی
۴۰ دقیقه

## درس

### late
```dart
class Config {
  late final String apiKey; // مقداردهی بعداً
  late int cacheSize;       // نه final — می‌تواند تغییر کند
}
```

### super parameters
```dart
class Animal {
  final String name;
  Animal(this.name);
}

class Dog extends Animal {
  Dog(super.name); // به‌جای Dog(String name) : super(name)
}
```

### Private named parameters (Dart 3.10+)
```dart
class Point {
  final double _x;
  final double _y;

  Point({required double x, required double y})
      : _x = x, _y = y;

  // Getter برای دسترسی
  double get x => _x;
  double get y => _y;
}
```

### Records در function signatures
```dart
(int, int) add((int, int) a, (int, int) b) {
  return (a.$1 + b.$1, a.$2 + b.$2);
}
```

## کد مهم

`src/main.dart` — همهٔ features.

## جمع‌بندی
- `late` برای lazy fields
- `super` parameters برای clean constructors
- Private named params برای encapsulation
- Records در signatures برای clean APIs

**جلسهٔ بعد:** Legacy Dart — مهاجرت به Null Safety.
