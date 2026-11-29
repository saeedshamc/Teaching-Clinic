# جلسه ۳۳ — Stream در Dart

## اهداف یادگیری
- `Stream<T>` برای async sequences
- `Stream.fromIterable` و `Stream.periodic`
- `await for` و `listen` را به‌کار ببرید

## پیش‌نیازها
- جلسهٔ ۳۲

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Stream چیست؟
`Stream<T>` = چندین مقدار async در طول زمان (مثل Future اما برای sequences).

```dart
Stream<int> countStream() async* {
  for (var i = 1; i <= 5; i++) {
    await Future.delayed(Duration(seconds: 1));
    yield i;
  }
}
```

### await for
```dart
await for (var value in countStream()) {
  print('Got: $value');
}
```

### listen
```dart
countStream().listen((value) {
  print('Got: $value');
});
```

### Stream.fromIterable
```dart
var stream = Stream.fromIterable([1,2,3]);
await for (var x in stream) print(x);
```

### Stream.periodic
```dart
var periodic = Stream.periodic(Duration(seconds: 1), (i) => i);
await for (var i in periodic.take(5)) print(i);
```

## کد مهم

`src/main.dart` — async* generator + await for + listen.

## خطاها
- فراموش کردن `async*` برای stream generator
- `await for` در non-async → error
- stream بدون `take` برای infinite → hang

## جمع‌بندی
- `Stream<T>` برای async sequence
- `async*` + `yield` برای custom stream
- `await for` برای consume
- `listen` برای subscribe

**جلسهٔ بعد:** StreamController.
