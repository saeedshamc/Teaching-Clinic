# پاسخ تمرین‌های جلسه ۳۳

## آسان
```dart
var stream = Stream.fromIterable([1,2,3]);
await for (var x in stream) print(x);
```

## متوسط
```dart
Stream<int> countUp(int n) async* {
  for (var i = 1; i <= n; i++) {
    await Future.delayed(Duration(milliseconds: 100));
    yield i;
  }
}

var periodic = Stream.periodic(Duration(seconds: 1), (i) => i);
await for (var i in periodic.take(5)) print(i);
```

## سخت
```dart
stream.listen(
  (data) => print('data: $data'),
  onError: (e) => print('error: $e'),
  onDone: () => print('done'),
);

var transformed = stream
    .map((e) => e * 2)
    .where((e) => e.isEven)
    .take(3);
```
