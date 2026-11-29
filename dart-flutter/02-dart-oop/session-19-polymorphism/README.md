# جلسه ۱۹ — چندریختی (Polymorphism) در Dart

## اهداف یادگیری
- `is` و `as` برای type checking/casting
- dynamic dispatch را بفهمید
- `covariant` و function types را بشناسید

## پیش‌نیازها
- جلسهٔ ۱۸

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### is / as
```dart
Animal a = Dog('Rex');
if (a is Dog) {
  print(a.name);         // Dog fields
}
var d = a as Dog;         // cast — اگر Dog نباشد crash
```

### type promotion
```dart
void check(Animal? a) {
  if (a is Dog) {
    print(a.breed);      // promoted to Dog — بدون cast
  }
}
```

### polymorphic calls
```dart
void makeSpeak(Animal a) => a.speak();   // هر subtype رفتار خودش
```

### function types
```dart
int Function(int) doubler = (x) => x * 2;
List<int> nums = [1,2,3].map(doubler).toList();
```

## کد مهم

`src/main.dart` — is/as/promotion + shape polymorphism.

## خطاهای رایج
- `as` روی type اشتباه → CastError
- `is` روی nullable → باید null check هم بکنید
- فراموش کردن promotion → cast دستی لازم

## جمع‌بندی
- `is` برای check، `as` برای cast
- type promotion بعد از `is`
- dynamic dispatch در method calls
- function types برای callbacks

**جلسهٔ بعد:** کلاس‌های انتزاعی.
