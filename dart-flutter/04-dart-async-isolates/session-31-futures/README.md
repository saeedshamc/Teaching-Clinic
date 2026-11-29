# جلسه ۳۱ — Future در Dart

## اهداف یادگیری
- `Future<T>` را به‌عنوان async result بفهمید
- `Future.delayed` و `Future.value` بسازید
- `.then`، `.catchError`، `.whenComplete` را به‌کار ببرید

## پیش‌نیازها
- جلسهٔ ۳۰

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Future چیست؟
`Future<T>` = مقداری که در آینده آماده می‌شود (async operation).

```dart
Future<String> fetchUser() async {
  await Future.delayed(Duration(seconds: 1));
  return 'Ali';
}
```

### ساخت Future
```dart
Future<int> computeAsync() {
  return Future.delayed(Duration(seconds: 1), () => 42);
}
```

### .then / .catchError
```dart
fetchUser()
  .then((name) => print('Got: $name'))
  .catchError((e) => print('Error: $e'))
  .whenComplete(() => print('Done'));
```

### Future.wait
```dart
var results = await Future.wait([
  fetchUser(),
  fetchOrders(),
]);
```

## کد مهم

`src/main.dart` — Future با delayed و chaining.

## خطاها
- فراموش کردن `await` → Future object print می‌شود نه مقدار
- `.then` بدون `await` در main → اجرا نمی‌شود
- `Future.wait` روی لیست خالی → []

## جمع‌بندی
- `Future<T>` برای async single value
- `async/await` برای sequential
- `.then` برای chaining
- `Future.wait` برای parallel

**جلسهٔ بعد:** async/await.
