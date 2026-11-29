# پاسخ تمرین‌های جلسه ۲۲

## آسان
```dart
mixin Timer {
  DateTime? _start;
  void start() => _start = DateTime.now();
  Duration? stop() => DateTime.now().difference(_start!);
}
class Task with Timer {}
```

## متوسط
```dart
mixin JsonSerializable {
  Map<String, dynamic> toJson();
}

abstract class Vehicle { String get brand; }
mixin Drivable on Vehicle {
  void drive() => print('${brand} driving');
}
```

## سخت
```dart
// ترتیب: آخرین mixin متد را override می‌کند
mixin A { void who() => print('A'); }
mixin B { void who() => print('B'); }
class C with A, B {}  // B.who() اجرا می‌شود

mixin Comparable2<T> {
  int compareTo(T other);
}
```
