# پاسخ تمرین‌های جلسه ۳۹

## آسان
```dart
var point = (10, 20); // positional
var user = (name: 'Ali', age: 25); // named
```

## متوسط
```dart
var a = (1, 'test');
var b = (1, 'test');
print(a == b); // true

var (x, y) = (10, 20);
var (:name, :age) = user;
```

## سخت
```dart
(int, String) getData() => (42, 'answer');

var users = [(name: 'A', age: 1), (name: 'B', age: 2)];
for (var (:name, :age) in users) {
  print('$name: $age');
}
```
