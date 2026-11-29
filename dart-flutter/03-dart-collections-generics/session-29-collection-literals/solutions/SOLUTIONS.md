# پاسخ تمرین‌های جلسه ۲۹

## آسان
```dart
var list = [
  'a',
  if (condition) 'b',
  'c',
];
var squares = [for (var i in 1..5) i * i];
```

## متوسط
```dart
var combined = [...list1, ...list2];
List<int>? maybe;
var safe = [...?maybe, 4, 5];
```

## سخت
```dart
var map = {
  for (var i in 1..5) 'k$i': i,
  if (flag) 'extra': 99,
};

var matrix = [
  [for (var i in 1..3) i],
  [for (var i in 4..6) i],
];
```
