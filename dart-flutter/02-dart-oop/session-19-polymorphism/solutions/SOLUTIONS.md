# پاسخ تمرین‌های جلسه ۱۹

## آسان
```dart
Animal a = Dog('Rex');
print(a is Dog);        // true
print(a is Cat);        // false
var d = a as Dog;
print(d.breed);
```

## متوسط
```dart
void check(Shape s) {
  if (s is Circle) {
    print(s.r);         // promoted — بدون cast
  }
}

var shapes = <Shape>[Circle(5), Rectangle(4, 6)];
for (var s in shapes) print(s.area);
```

## سخت
```dart
// Dart 3 pattern
void describe(Object obj) {
  switch (obj) {
    case Circle r: print('Circle r=${r.r}');
    case Rectangle w: print('Rect ${w.w}x${w.h}');
    default: print('other');
  }
}

int Function(int) doubler = (x) => x * 2;
var doubled = [1,2,3].map(doubler).toList();
```
