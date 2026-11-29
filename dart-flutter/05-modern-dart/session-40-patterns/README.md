# جلسه ۴۰ — Patterns در Dart 3

## اهداف یادگیری
- Pattern matching با switch
- Destructuring با patterns
- if-case و switch expressions
- Object patterns و logical patterns

## پیش‌نیازها
- جلسهٔ ۳۹ (Records)

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Pattern matching چیست؟
Dart 3 الگوی `switch` قدرتمند با pattern matching معرفی کرد — مثل `case` در Swift یا `match` در Rust.

### Switch expressions
```dart
var result = switch (value) {
  1 => 'one',
  2 => 'two',
  _ => 'other',
};
```

### Type patterns
```dart
void describe(Object obj) {
  switch (obj) {
    case int():
      print('Integer: $obj');
    case String():
      print('String: $obj');
    case List<int>():
      print('List of int');
    default:
      print('Unknown type');
  }
}
```

### Record patterns
```dart
var point = (x: 10, y: 20);
switch (point) {
  case (x: 0, y: 0):
    print('Origin');
  case (x: var x, y: var y):
    print('Point at ($x, $y)');
}
```

### Logical patterns
```dart
switch (value) {
  case > 0 && < 10:
    print('Small positive');
  case 0 || -1:
    print('Zero or negative one');
  case String s when s.length > 5:
    print('Long string');
}
```

### if-case
```dart
if (case [int x, int y] = point) {
  print('Point: ($x, $y)');
}
```

## کد مهم

`src/main.dart` — switch expressions، type patterns، record patterns، logical patterns.

## خطاهای رایج
- `case` بدون `break` → در Dart 3 نیازی نیست
- Pattern غیر exhaustive → compiler warning
- `when` clause برای conditional logic

## جمع‌بندی
- Switch expressions برای value-producing
- Type patterns برای type checking
- Record patterns برای destructuring
- Logical patterns برای complex conditions

**جلسهٔ بعد:** Sealed classes.
