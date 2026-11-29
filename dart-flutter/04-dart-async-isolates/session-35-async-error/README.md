# جلسه ۳۵ — مدیریت خطای Async در Dart

## اهداف یادگیری
- Future و Stream error handling را کامل بدانید
- `try/catch` در async functions
- `onError` و `catchError` callbacks
- `Future.wait` و `Future.any` با error
- difference بین sync و async errors

## پیش‌نیازها
- جلسه‌های ۳۱، ۳۳

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### try/catch در async
```dart
Future<int> fetchData() async {
  try {
    var result = await someAsyncCall();
    return result;
  } catch (e) {
    print('Error: $e');
    return -1;
  }
}
```

### Future error callbacks
```dart
fetchData()
  .then((value) => print('Success: $value'))
  .catchError((error) => print('Error: $error'));
```

### Future.wait با error
```dart
try {
  var results = await Future.wait([
    fetchUser(),
    fetchPosts(),
  ]);
  print('All done: $results');
} catch (e) {
  print('One of them failed: $e');
}
```

### Stream error handling
```dart
stream.listen(
  (data) => print('Data: $data'),
  onError: (error) => print('Stream error: $error'),
  onDone: () => print('Stream done'),
  cancelOnError: false, // ادامه بعد از error
);
```

### Zone-based error handling
```dart
runZonedGuarded(() async {
  // کد async شما
}, (error, stackTrace) {
  print('Uncaught async error: $error');
});
```

## کد مهم

`src/main.dart` — همهٔ الگوهای error handling.

## خطاهای رایج
- فراموش کردن `await` در try/catch → catch کار نمی‌کند
- `catchError` بدون `onError` در Stream → error propagate می‌شود
- `Future.wait` بدون try/catch → اولین error کل batch را می‌شکند
- `cancelOnError: true` (default) → stream بعد از اولین error بسته می‌شود

## جمع‌بندی
- `try/catch` + `await` برای sequential async
- `catchError` برای callback-style Futures
- `onError` در Stream.listen برای stream errors
- `runZonedGuarded` برای global async error catching

**جلسهٔ بعد:** Isolate Basics.
