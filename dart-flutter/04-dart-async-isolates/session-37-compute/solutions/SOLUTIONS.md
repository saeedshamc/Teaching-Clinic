# پاسخ تمرین‌های جلسه ۳۷

## آسان
```dart
void worker(SendPort sendPort) {
  sendPort.send(processData(1000));
}

var port = ReceivePort();
await Isolate.spawn(worker, port.sendPort);
var result = await port.first;
```

## متوسط
```dart
// Flutter
import 'package:flutter/foundation.dart';
var result = await compute(processData, 1000000);

// Parallel
var results = await Future.wait([
  runComputation(1000),
  runComputation(2000),
]);
```

## سخت
```dart
void processListWorker(SendPort sendPort) {
  var list = [1, 2, 3, 4, 5];
  var result = list.map((x) => x * x).toList();
  sendPort.send(result);
}

void errorWorker(SendPort sendPort) {
  sendPort.send('Error occurred');
}
```
