# پاسخ تمرین‌های جلسه ۴۰

## آسان
```dart
var result = switch (value) {
  1 => 'one',
  2 => 'two',
  _ => 'other',
};

switch (obj) {
  case int(): print('int');
  case String(): print('string');
}
```

## متوسط
```dart
var (x, y) = (10, 20);
switch (point) {
  case (x: 0, y: 0): print('origin');
  case (x: var x, y: var y): print('($x, $y)');
}

switch (v) {
  case > 0 && < 10: print('small');
  case < 0: print('negative');
}
```

## سخت
```dart
sealed class Shape {}
class Circle extends Shape { final double r; Circle(this.r); }

double area(Shape s) => switch (s) {
  Circle(radius: var r) => 3.14 * r * r,
};

if (list case [int a, int b]) {
  print('$a + $b');
}
```
