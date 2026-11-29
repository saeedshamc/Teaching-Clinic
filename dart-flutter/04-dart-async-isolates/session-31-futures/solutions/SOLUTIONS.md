# پاسخ تمرین‌های جلسه ۳۱

## آسان
```dart
Future<String> hello() async {
  await Future.delayed(Duration(seconds: 1));
  return 'hello';
}
void main() async {
  var result = await hello();
  print(result);
}
```

## متوسط
```dart
var results = await Future.wait([future1(), future2()]);

future1().then((r) => print(r));
```

## سخت
```dart
try {
  var data = await riskyFuture();
} catch (e) {
  print('Error: $e');
}

var first = await Future.any([fastFuture(), slowFuture()]);
```
