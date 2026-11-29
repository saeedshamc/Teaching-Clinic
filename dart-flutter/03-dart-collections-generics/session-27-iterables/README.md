# جلسه ۲۷ — Iterable و Iterator در Dart

## اهداف یادگیری
- `Iterable` را به‌عنوان lazy sequence بفهمید
- `Iterator` با `moveNext`/`current` را بشناسید
- `sync*` و `async*` برای ساخت custom iterables

## پیش‌نیازها
- جلسهٔ ۲۶

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Iterable
```dart
var list = [1,2,3];
var iterable = list.map((e) => e * 2);   // lazy — هنوز اجرا نشده
print(iterable);                         // Instance of MappedIterable
print(iterable.toList());                // [2,4,6] — حالا اجرا می‌شود
```

### Iterator
```dart
var it = list.iterator;
while (it.moveNext()) {
  print(it.current);
}
```

### sync* برای ساخت iterable
```dart
Iterable<int> countUp(int n) sync* {
  for (var i = 1; i <= n; i++) {
    yield i;
  }
}

for (var x in countUp(5)) print(x);
```

### yield*
```dart
Iterable<int> fibonacci(int n) sync* {
  int a = 0, b = 1;
  for (var i = 0; i < n; i++) {
    yield a;
    int next = a + b;
    a = b; b = next;
  }
}
```

## کد مهم

`src/main.dart` — lazy iterables + sync* generators.

## خطاها
- iterable lazy است — چند بار iterate کنید ممکن است re-evaluate شود
- `sync*` روی non-iterable → error
- `yield*` برای delegate به iterable دیگر

## جمع‌بندی
- `Iterable` = lazy sequence
- `Iterator` = moveNext/current
- `sync*` + `yield` برای custom iterables
- `yield*` برای composition

**جلسهٔ بعد:** Comparable و sorting.
