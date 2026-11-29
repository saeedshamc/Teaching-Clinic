# جلسه ۳۲ — async/await در Dart

## اهداف یادگیری
- `async` و `await` را به‌کار ببرید
- sequential و parallel async operations
- error handling در async context

## پیش‌نیازها
- جلسهٔ ۳۱

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### async/await پایه
```dart
Future<String> getUser() async {
  await Future.delayed(Duration(seconds: 1));
  return 'Ali';
}

void main() async {
  var user = await getUser();
  print(user);
}
```

### sequential vs parallel
```dart
// sequential — یکی بعد از دیگری
var a = await task1();
var b = await task2();

// parallel — هم‌زمان
var results = await Future.wait([task1(), task2()]);
```

### error handling
```dart
try {
  var result = await riskyTask();
} catch (e) {
  print('Error: $e');
}
```

### async در loops
```dart
for (var item in items) {
  await process(item);   // sequential
}
// یا parallel:
await Future.wait(items.map((i) => process(i)));
```

## کد مهم

`src/main.dart` — async functions با delay و error handling.

## خطاها
- `await` در non-async function → compile error
- فراموش کردن `async` در function که Future برمی‌گرداند
- `await` روی non-Future → warning

## جمع‌بندی
- `async` برای function که Future برمی‌گرداند
- `await` برای pause تا Future complete
- `Future.wait` برای parallel
- try/catch برای async errors

**جلسهٔ بعد:** Stream.
