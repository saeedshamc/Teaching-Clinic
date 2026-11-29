# پاسخ تمرین‌های جلسه ۲۷

## آسان
```dart
Iterable<int> countUp(int n) sync* {
  for (var i = 1; i <= n; i++) yield i;
}
Iterable<int> evens() sync* {
  var i = 0;
  while (true) { yield i; i += 2; }
}
```

## متوسط
```dart
Iterable<int> fibonacci(int n) sync* {
  int a = 0, b = 1;
  for (var i = 0; i < n; i++) {
    yield a;
    int next = a + b; a = b; b = next;
  }
}
Iterable<int> combined(Iterable<int> a, Iterable<int> b) sync* {
  yield* a; yield* b;
}
```

## سخت
```dart
// lazy side effects
var evaluated = <int>[];
var lazy = [1,2,3].map((e) { evaluated.add(e); return e*10; });
print(evaluated);   // [] — هنوز اجرا نشده
print(lazy.first);  // 10 — فقط اولین
print(evaluated);   // [1] — فقط اولین evaluate شد
```
