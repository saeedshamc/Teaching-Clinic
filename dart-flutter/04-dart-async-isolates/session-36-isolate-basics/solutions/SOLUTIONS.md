# پاسخ تمرین‌های جلسه ۳۶

## آسان
```dart
void worker(SendPort sendPort) {
  sendPort.send(computeResult());
}

var port = ReceivePort();
await Isolate.spawn(worker, port.sendPort);
var result = await port.first;
```

## متوسط
```dart
var results = await Future.wait([
  runIsolate(task1, arg1),
  runIsolate(task2, arg2),
]);

Isolate.exit(Isolate.current, result);
```

## سخت
```dart
void processList(SendPort sendPort) {
  var list = [1, 2, 3, 4, 5];
  var sum = list.reduce((a, b) => a + b);
  sendPort.send(sum);
}

void errorWorker(SendPort sendPort) {
  sendPort.send('Error: something failed');
}
```
