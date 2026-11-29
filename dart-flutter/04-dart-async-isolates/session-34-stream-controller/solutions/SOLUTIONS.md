# پاسخ تمرین‌های جلسه ۳۴

## آسان
```dart
var controller = StreamController<int>();
controller.stream.listen((v) => print(v));
controller.add(1); controller.add(2); controller.add(3);
await controller.close();
```

## متوسط
```dart
var broadcast = StreamController<String>.broadcast();
broadcast.stream.listen((m) => print('L1: $m'));
broadcast.stream.listen((m) => print('L2: $m'));
broadcast.add('hello');
await broadcast.close();

var c = StreamController<int>(
  onListen: () => print('listen'),
  onCancel: () => print('cancel'),
);
```

## سخت
```dart
controller.addError(Exception('fail'));
stream.listen((v) => print(v), onError: (e) => print(e));

// event-driven
var events = StreamController<String>();
Timer.periodic(Duration(seconds: 1), (_) => events.add('tick'));
```
