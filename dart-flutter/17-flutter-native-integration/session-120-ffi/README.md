# جلسه ۱۲۰ — FFI (Foreign Function Interface)

## اهداف یادگیری
- `dart:ffi` برای فراخوانی توابع native (C/C++)
- `DynamicLibrary` و `lookupFunction`
- `ffigen` برای تولید خودکار bindings
- مثال با یک کتابخانهٔ سادهٔ C
- تفاوت FFI با Platform Channels

## پیش‌نیازها
- جلسه ۱۱۹ (Platform Channels)
- آشنایی با C پایه

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### FFI چیست؟
FFI به Dart اجازه می‌دهد مستقیماً توابع native (C/C++) را بدون Platform Channel صدا بزند — سریع‌تر و بدون overhead serialization.

### چه زمانی FFI؟
- کتابخانهٔ native موجود (مثلاً SQLite, OpenSSL)
- Performance-critical code
- FFI سریع‌تر از Platform Channel است ولی محدود به C ABI است

### ساختار ساده
```dart
import 'dart:ffi';
import 'package:ffi/ffi.dart';
import 'dart:io';

// 1. Load the library
final lib = Platform.isAndroid
    ? DynamicLibrary.open('libmylib.so')
    : Platform.isIOS
        ? DynamicLibrary.process()  // iOS: embedded in app
        : DynamicLibrary.open('mylib.dll');

// 2. Lookup function
typedef NativeAddC = Int32 Function(Int32, Int32);
typedef DartAdd = int Function(int, int);

final add = lib.lookupFunction<NativeAddC, DartAdd>('add');

// 3. Call it
final result = add(3, 4); // 7
```

### مثال با libm (ریاضی)
```dart
import 'dart:ffi';
import 'dart:io';

final libm = Platform.isWindows
    ? DynamicLibrary.open('msvcrt.dll')
    : DynamicLibrary.open('libm.so.6');

typedef NativeCos = Double Function(Double);
typedef DartCos = double Function(double);

final cos = libm.lookupFunction<NativeCos, DartCos>('cos');
print(cos(0.0)); // 1.0
```

### String Passing
```dart
import 'package:ffi/ffi.dart';

// C function: int strlen(const char* s)
typedef NativeStrlen = IntPtr Function(Pointer<Utf8>);
typedef DartStrlen = int Function(Pointer<Utf8>);

final strlen = lib.lookupFunction<NativeStrlen, DartStrlen>('strlen');

final str = 'Hello'.toNativeUtf8();
final length = strlen(str);
calloc.free(str);
print('Length: $length');
```

### ffigen — تولید خودکار
برای header fileهای بزرگ، `ffigen` bindings را خودکار تولید می‌کند:
```bash
dart run ffigen --config ffigen.yaml
```
`ffigen.yaml`:
```yaml
name: mylib_bindings
output: 'lib/mylib_bindings.dart'
headers:
  entry-points:
    - 'native/mylib.h'
```

### پکیج‌های کمکی
- `package:ffi` — `toNativeUtf8`, `calloc`, pointer utilities
- `package:ffigen` — code generation از C headers
- `hooks` + `code_assets` — برای build native code در Flutter 3.22+

### Native code در پروژه
```
project/
├── native/
│   ├── mylib.h      # C header
│   ├── mylib.c      # C implementation
│   └── CMakeLists.txt
├── lib/
│   └── ffi_bindings.dart
└── pubspec.yaml
```

## خطاهای رایج
- `DynamicLibrary.open` با نام اشتباه → `Failed to load dynamic library`
- فراموش کردن `calloc.free` → memory leak
- پاس دادن Dart String مستقیم به C → باید `toNativeUtf8` شود
- iOS: `DynamicLibrary.open` برای framework از `DynamicLibrary.process()` استفاده کنید

## کد این جلسه
`lib/main.dart` از `libm` برای محاسبات مثلثاتی استفاده می‌کند — بدون نیاز به native code جدید.

## جمع‌بندی
- FFI برای C/C++ native functions
- `lookupFunction<NativeType, DartType>`
- `package:ffi` برای string/pointer utilities
- `ffigen` برای code generation از headers

**جلسه بعد:** جلسه ۱۲۱ — Camera, Maps, و Permissions.
