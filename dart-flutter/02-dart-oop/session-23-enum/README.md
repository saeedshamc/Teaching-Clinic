# جلسه ۲۳ — Enum پیشرفته در Dart

## اهداف یادگیری
- enum با فیلد و متد بسازید
- `values` و `index` را استفاده کنید
- `switch` روی enum بنویسید

## پیش‌نیازها
- جلسهٔ ۲۲

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### enum ساده
```dart
enum Color { red, green, blue }
```

### enum با فیلد و متد
```dart
enum HttpStatus {
  ok(200, 'OK'),
  notFound(404, 'Not Found'),
  error(500, 'Internal Error');

  final int code;
  final String description;
  const HttpStatus(this.code, this.description);
}

// متد
extension HttpStatusExt on HttpStatus {
  bool get isSuccess => code >= 200 && code < 300;
}
```

### values و index
```dart
for (var c in Color.values) {
  print('${c.name}: ${c.index}');
}
Color c = Color.values[1];   // green
```

### switch روی enum
```dart
switch (status) {
  case HttpStatus.ok: print('success');
  case HttpStatus.notFound: print('missing');
  default: print('error');
}
```

## کد مهم

`src/main.dart` — HttpStatus/Color enum با features.

## خطاهای رایج
- `enum` بدون `const` constructor → error
- `values` روی enum → List<Enum>
- فراموش کردن `default` در switch → warning در Dart 3

## جمع‌بندی
- enum با فیلد و متد
- `values` برای iterate
- `index` برای numeric
- `switch` برای exhaustive handling

**جلسهٔ بعد:** Extension Methods.
