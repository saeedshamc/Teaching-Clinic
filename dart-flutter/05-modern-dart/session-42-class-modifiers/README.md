# جلسه ۴۲ — Class Modifiers در Dart 3

## اهداف یادگیری
- `final`, `base`, `interface`, `sealed`, `mixin class` modifiers
- تفاوت هر کدام و چه زمانی استفاده کنید
- Control flow analysis با final classes

## پیش‌نیازها
- جلسهٔ ۴۱ (Sealed)

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### Modifierهای کلاس در Dart 3
```dart
class Normal {}        // همه می‌توانند extend/implement کنند
final class Final {}   // فقط extend (نه implement) در همان library
base class Base {}     // فقط extend (نه implement) در هر library
interface class Iface {} // فقط implement (نه extend) در هر library
sealed class Sealed {}  // فقط extend در همان library
mixin class Mixin {}   // هم class هم mixin
```

### final class
```dart
final class Animal {
  final String name;
  Animal(this.name);
}

// در همان library:
class Dog extends Animal {  // OK — extend مجاز
  Dog(super.name);
}

// در library دیگر:
// class Cat extends Animal {} // ERROR — final نمی‌تواند خارج extend شود
```

### base class
```dart
base class Vehicle {
  void drive() {}
}

// base class می‌تواند در library دیگر extend شود اما نه implement
```

### interface class
```dart
interface class Repository {
  Future<List<dynamic>> getAll();
}

class UserRepository implements Repository {  // OK — implement
  @override
  Future<List<dynamic>> getAll() async => [];
}

// class X extends Repository {} // ERROR — interface نمی‌تواند extend شود
```

### mixin class
```dart
mixin class Logger {
  void log(String msg) => print(msg);
}

// هم به‌عنوان class استفاده می‌شود هم به‌عنوان mixin
class Service with Logger {}
class MyLogger extends Logger {}
```

## کد مهم

`src/main.dart` — همهٔ modifierها با مثال.

## خطاهای رایج
- `final class` را در library دیگر extend کنید → error
- `interface class` را extend کنید → error
- `sealed` را instantiate کنید → error
- `base` را implement کنید → error

## جمع‌بندی
- `final` — closed extension در همان library
- `base` — open extension در همهٔ libraryها
- `interface` — فقط contract، نه implementation
- `sealed` — closed hierarchy با exhaustiveness
- `mixin class` — flexible dual-purpose

**جلسهٔ بعد:** Extension types.
