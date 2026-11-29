# پاسخ تمرین‌های جلسه ۲۶

## آسان
```dart
class Box<T> {
  T value;
  Box(this.value);
  T get() => value;
}
var b1 = Box<int>(42);
var b2 = Box<String>('hello');

T identity<T>(T x) => x;
```

## متوسط
```dart
class Repository<T> {
  final List<T> _items = [];
  void add(T item) => _items.add(item);
  T? find(bool Function(T) test) => _items.where(test).firstOrNull;
  List<T> getAll() => List.unmodifiable(_items);
}

T max<T extends num>(T a, T b) => a > b ? a : b;
```

## سخت
```dart
class Pair<K, V> {
  K key; V value;
  Pair(this.key, this.value);
}

void sortList<T>(List<T> list, int Function(T, T) compare) {
  list.sort(compare);
}
sortList<int>([3,1,2], (a,b) => a.compareTo(b));
```
