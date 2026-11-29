# پاسخ تمرین‌های جلسه ۴۴

## آسان
```dart
class Config {
  late final String apiKey;
  void init(String key) => apiKey = key;
}

class Dog extends Animal {
  Dog(super.name);
}
```

## متوسط
```dart
class Point {
  final double _x;
  Point({required double x}) : _x = x;
  double get x => _x;
}

(int, int) addPoints((int, int) a, (int, int) b) {
  return (a.$1 + b.$1, a.$2 + b.$2);
}
```

## سخت
```dart
class LazyLoader {
  late final _data = _loadData(); // lazy — فقط وقتی accessed شود
  dynamic _loadData() => 'loaded';
}

class User extends Person {
  User({required super.name, required super.email});
}
```
