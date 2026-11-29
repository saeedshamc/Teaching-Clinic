# جلسه ۴۱ — Sealed Classes در Dart 3

## اهداف یادگیری
- `sealed` modifier چیست
- Sealed class vs abstract class vs interface
- Pattern matching روی sealed classes
- Exhaustive switch بدون default

## پیش‌نیازها
- جلسهٔ ۴۰ (Patterns)

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### Sealed class چیست؟
`sealed` class فقط می‌تواند در همان library extend شود — محدود کردن hierarchy.

### Syntax
```dart
sealed class Shape {}
class Circle extends Shape { ... }
class Rectangle extends Shape { ... }
```

### تفاوت با abstract
| `abstract` | `sealed` |
|---|---|
| می‌تواند در هر library extend شود | فقط در همان library |
| exhaustiveness چک نمی‌شود | compiler exhaustiveness چک می‌کند |
| برای general abstraction | برای closed hierarchies |

### Pattern matching روی sealed
```dart
double area(Shape shape) {
  return switch (shape) {
    Circle(radius: var r) => 3.14 * r * r,
    Rectangle(width: var w, height: var h) => w * h,
    // Triangle را فراموش نکن — compiler خطا می‌دهد
  };
}
```

### when clause
```dart
String describe(Shape shape) {
  return switch (shape) {
    Circle(radius: var r) when r > 10 => 'Big circle',
    Circle(radius: var r) => 'Small circle',
    Rectangle(width: var w, height: var h) when w == h => 'Square',
    Rectangle(width: var w, height: var h) => 'Rectangle ${w}x$h',
  };
}
```

## کد مهم

`src/main.dart` — sealed class با exhaustive switch.

## خطاهای رایج
- `sealed` در file جداگانه → subclasses باید در همان file باشند
- فراموش کردن subtype در switch → compiler error (good!)
- `sealed` نمی‌تواند instantiate شود

## جمع‌بندی
- `sealed` برای closed type hierarchies
- Compiler exhaustiveness checking
- Pattern matching بدون default
- Perfect برای AST، UI states، domain models

**جلسهٔ بعد:** Class modifiers (final, base, interface).
