# پاسخ تمرین‌های جلسه ۱۲۰

## آسان

### ۱. pow
```dart
typedef NativePow = Double Function(Double, Double);
typedef DartPow = double Function(double, double);
final pow = _libm!.lookupFunction<NativePow, DartPow>('pow');
print(pow(2, 10)); // 1024.0
```

### ۲. sqrt
```dart
typedef NativeSqrt = Double Function(Double);
typedef DartSqrt = double Function(double);
final sqrt = _libm!.lookupFunction<NativeSqrt, DartSqrt>('sqrt');
print(sqrt(144)); // 12.0
```

## متوسط

### ۳. Custom C library
`native/mylib.h`:
```c
#ifndef MYLIB_H
#define MYLIB_H
int add(int a, int b);
#endif
```
`native/mylib.c`:
```c
#include "mylib.h"
int add(int a, int b) { return a + b; }
```
Dart:
```dart
final mylib = DynamicLibrary.open('libmylib.so');
typedef NativeAdd = Int32 Function(Int32, Int32);
typedef DartAdd = int Function(int, int);
final add = mylib.lookupFunction<NativeAdd, DartAdd>('add');
print(add(5, 7)); // 12
```

### ۴. ffigen
`ffigen.yaml`:
```yaml
name: mylib_bindings
output: 'lib/mylib_bindings.dart'
headers:
  entry-points:
    - 'native/mylib.h'
```
```bash
dart run ffigen --config ffigen.yaml
```

## سخت

### ۵. Struct
```dart
final class Point extends Struct {
  @Double()
  external double x;
  @Double()
  external double y;
}

typedef NativeDistance = Double Function(Pointer<Point>, Pointer<Point>);
typedef DartDistance = double Function(Pointer<Point>, Pointer<Point>);
final distance = lib.lookupFunction<NativeDistance, DartDistance>('distance');

final p1 = calloc<Point>();
p1.ref.x = 0.0;
p1.ref.y = 0.0;
final p2 = calloc<Point>();
p2.ref.x = 3.0;
p2.ref.y = 4.0;
print(distance(p1, p2)); // 5.0
calloc.free(p1);
calloc.free(p2);
```

### ６. Callback
```dart
// C: void register_callback(void (*cb)(int))
typedef NativeCallback = Void Function(Int32);
typedef DartCallback = void Function(int);

final callback = NativeCallable<DartCallback>.isolateLocal(
  (int value) => print('Callback: $value'),
).nativeFunction;

lib.lookupFunction<Void Function(Pointer<NativeFunction<Void Function(Int32)>>),
    void Function(Pointer<NativeFunction<DartCallback>>)>
  ('register_callback')(callback);
```

### ۷. hooks
```yaml
# pubspec.yaml
hooks:
  user_defines:
    native_lib: true
```
`scripts/native_lib.c`:
```c
int multiply(int a, int b) { return a * b; }
```
`hook/build.dart`:
```dart
import 'package:hooks/hooks.dart';
import 'package:code_assets/code_assets.dart';

void main(List<String> args) async {
  await build(args, (input, output) async {
    // Build native library
    final file = File('native/mylib.c');
    // ... compile with cc
  });
}
```
