# جلسه ۳۶ — Isolate Basics در Dart

## اهداف یادگیری
- Isolate چیست و چرا لازم است
- `Isolate.spawn` برای اجرای parallel code
- `SendPort`/`ReceivePort` برای communication
- محدودیت‌های isolate (no shared memory)

## پیش‌نیازها
- جلسه‌های ۳۱–۳۵ (async)

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### مشکل: Dart single-threaded
Dart فقط یک isolate دارد — UI thread. کارهای سنگین CPU-bound رابط کاربری را block می‌کنند.

### Isolate.spawn
```dart
import 'dart:isolate';

void heavyComputation(SendPort sendPort) {
  var result = 0;
  for (var i = 0; i < 1000000000; i++) {
    result += i;
  }
  sendPort.send(result);
}

void main() async {
  var receivePort = ReceivePort();
  await Isolate.spawn(heavyComputation, receivePort.sendPort);
  var result = await receivePort.first;
  print('Result: $result');
}
```

### ارسال داده بین isolate‌ها
فقط objectهای simple (int, String, List, Map) می‌توانند send شوند — نه closure، نه function.

### Isolate.exit
```dart
Isolate.exit(isolate, result); // terminate و send result
```

###-Isolate.current
```dart
print('Current isolate: ${Isolate.current.debugName}');
```

## کد مهم

`src/main.dart` — spawn، send/receive، exit.

## خطاهای رایج
- تلاش برای send کردن function/closure → error
- فراموش کردن `receivePort.close()` → memory leak
- `Isolate.spawn` با top-level function فقط (نه lambda)
- data sent باید serializable باشد

## جمع‌بندی
- Isolate برای CPU-bound parallel work
- `Isolate.spawn` + `SendPort`/`ReceivePort`
- فقط simple data قابل ارسال
- `Isolate.exit` برای clean shutdown

**جلسهٔ بعد:** `compute` function.
