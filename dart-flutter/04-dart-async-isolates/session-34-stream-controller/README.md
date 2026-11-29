# جلسه ۳۴ — StreamController در Dart

## اهداف یادگیری
- `StreamController` برای custom streams
- `add`/`addError`/`close` را به‌کار ببرید
- broadcast vs single-subscription streams

## پیش‌نیازها
- جلسهٔ ۳۳

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### StreamController پایه
```dart
var controller = StreamController<int>();

controller.stream.listen((value) {
  print('Got: $value');
});

controller.add(1);
controller.add(2);
controller.add(3);
controller.close();
```

### async* vs StreamController
- `async*` برای simple generators
- `StreamController` برای complex event-driven streams

### broadcast stream
```dart
var controller = StreamController<int>.broadcast();
// چند listener می‌توانند subscribe کنند
```

### onListen/onCancel
```dart
var controller = StreamController<int>(
  onListen: () => print('Listener added'),
  onCancel: () => print('Listener removed'),
);
```

## کد مهم

`src/main.dart` — StreamController با add/close/broadcast.

## خطاها
- `add` بعد از `close` → error
- single-subscription stream با چند listener → error — broadcast استفاده کنید
- فراموش کردن `close` → stream باز می‌ماند

## جمع‌بندی
- `StreamController` برای event-driven streams
- `add` برای push، `close` برای end
- broadcast برای multi-listener
- onListen/onCancel برای lifecycle

**جلسهٔ بعد:** مدیریت خطای Async.
