# جلسه ۱۸ — ارث‌بری در Dart

## اهداف یادبری
- `extends` برای ارث‌بری کلاس‌ها
- `super` برای دسترسی به parent
- `@override` برای override متدها

## پیش‌نیازها
- جلسهٔ ۱۷

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### ارث‌بری پایه
```dart
class Animal {
  String name;
  Animal(this.name);
  void speak() => print('$name makes a sound');
}

class Dog extends Animal {
  Dog(String name) : super(name);
  @override
  void speak() => print('$name barks!');
}

class Cat extends Animal {
  Cat(String name) : super(name);
  @override
  void speak() => print('$name meows!');
}
```

### super
```dart
class Student extends Person {
  Student(String name, int age, this.studentId)
      : super(name, age);
}
```

### polymorphism در عمل
```dart
var animals = <Animal>[Dog('Rex'), Cat('Tom')];
for (var a in animals) a.speak();   // dynamic dispatch
```

## کد مهم

`src/main.dart` — Animal/Dog/Cat + Vehicle/Car/Bicycle.

## خطاهای رایج
- فراموش کردن `super(...)` در constructor فرزند → error
- `@override` بدون override واقعی → warning
- دسترسی به private members والد → ممکن نیست (`_x` فقط در همان library)

## جمع‌بندی
- `extends` برای single inheritance
- `super` برای parent constructor/method
- `@override` برای clarity و safety
- polymorphism با لیست والد

**جلسهٔ بعد:** چندریختی (Polymorphism).
