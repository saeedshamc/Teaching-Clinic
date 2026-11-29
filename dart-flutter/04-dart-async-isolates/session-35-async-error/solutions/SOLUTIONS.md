# پاسخ تمرین‌های جلسه ۳۵

## آسان
```dart
try {
  var result = await fetchData();
  print(result);
} catch (e) {
  print('Error: $e');
}

fetchData().catchError((e) => print('Error: $e'));
```

## متوسط
```dart
try {
  await Future.wait([fetchA(), fetchB()]);
} catch (e) {
  print('Failed: $e');
}

stream.listen(
  (v) => print(v),
  onError: (e) => print(e),
  cancelOnError: false,
);
```

## سخت
```dart
await runZonedGuarded(() async {
  await riskyOperation();
}, (error, stack) => print('Global: $error'));

Future<T> withRetry<T>(Future<T> Function() fn, int maxRetries) async {
  for (var i = 0; i < maxRetries; i++) {
    try { return await fn(); } catch (e) {
      if (i == maxRetries - 1) rethrow;
      await Future.delayed(Duration(seconds: 1));
    }
  }
  throw Exception('Unreachable');
}
```
