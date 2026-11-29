# جلسه ۳۹ — Records در Dart 3

## اهداف یادگیری
- Record type چیست
- Named و positional fields
- Record equality و destructuring
- استفاده از Record به‌جای کلاس‌های ساده

## پیش‌نیازها
- جلسات پایهٔ Dart (فاز ۱ و ۲)

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### Record چیست؟
Record یک immutable aggregate type است — مثل tuple در زبان‌های دیگر. بدون نیاز به تعریف کلاس.

### Positional records
```dart
// (int, String) — two positional fields
var point = (10, 20);
print(point.$1); // 10
print(point.$2); // 20
```

### Named records
```dart
// Named fields — readable and self-documenting
var user = (name: 'Ali', age: 25, isActive: true);
print(user.name);   // Ali
print(user.age);    // 25
print(user.isActive); // true
```

### Record equality
Records با value equality کار می‌کنند:
```dart
var a = (1, 'hello');
var b = (1, 'hello');
print(a == b); // true — records are equal by value
```

### Destructuring
```dart
var (x, y) = (10, 20);
print('x: $x, y: $y');

var (name, age) = ('Ali', 25);
print('$name is $age years old');

// Named destructuring
var (:name, :age) = (name: 'Sara', age: 30);
print('$name is $age');
```

### Record as return type
```dart
(int, String) getCoordinates() {
  return (10, 20);
}

(String, int, bool) getUserInfo() {
  return ('Ali', 25, true);
}
```

## کد مهم

`src/main.dart` — records با positional/named fields، equality، destructuring.

## خطاهای رایج
- `$1`, `$2` برای positional fields (نه index)
- Record fields immutable — نمی‌توان تغییر داد
- Named fields باید unique باشند
- Record نمی‌تواند mutable باشد

## جمع‌بندی
- Record برای simple data aggregation
- Positional برای tuples، Named برای structured data
- Value equality بدون override `==`
- Destructuring برای clean code

**جلسهٔ بعد:** Patterns در Dart 3.
