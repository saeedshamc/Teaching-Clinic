# جلسه ۳۷ — `compute` و Flutter Isolates

## اهداف یادگیری
- `compute` function برای simple isolate usage
- تفاوت `compute` با `Isolate.spawn`
- `compute` کافی است و چه زمانی `Isolate.spawn` لازم است
- `FlutterIsolate` برای advanced cases

## پیش‌نیازها
- جلسهٔ ۳۶ (Isolate Basics)

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### compute — simple wrapper
`compute` از `package:flutter/foundation.dart` — یک wrapper ساده روی `Isolate.spawn`.

```dart
import 'package:flutter/foundation.dart';

Future<int> heavyComputation(int n) async {
  return await compute(_processData, n);
}

int _processData(int n) {
  var result = 0;
  for (var i = 0; i < n; i++) {
    result += i * i;
  }
  return result;
}
```

### compute vs Isolate.spawn
| `compute` | `Isolate.spawn` |
|---|---|
| Simple API | More control |
| Automatic port management | Manual SendPort/ReceivePort |
| Flutter-only | Pure Dart |
| Good for one-shot tasks | Good for long-running workers |

### محدودیت compute
- فقط Flutter projects (نه pure Dart CLI)
- فقط یک result برمی‌گرداند
- برای complex communication از `Isolate.spawn` استفاده کنید

### Isolate در pure Dart
در pure Dart (بدون Flutter) از `Isolate.spawn` مستقیم استفاده کنید.

## کد مهم

`src/main.dart` — `Isolate.spawn` برای pure Dart (compute Flutter-only است).

## خطاهای رایج
- استفاده از `compute` در pure Dart → import error
- `compute` با closure → error (باید top-level function باشد)
- `compute` برای long-running → timeout

## جمع‌بندی
- `compute` برای simple one-shot tasks در Flutter
- `Isolate.spawn` برای complex/long-running
- همیشه top-level function برای isolate entry

**جلسهٔ بعد:** Capstone Async.
