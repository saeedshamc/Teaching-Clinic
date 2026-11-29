# جلسه ۱۶ — کلاس و آبجکت در Dart

## اهداف یادگیری
- کلاس و آبجکت را تعریف و استفاده کنید
- فیلدها و متدها را بشناسید
- `this` و instance members را بفهمید

## پیش‌نیازها
- جلسهٔ ۱۵

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### کلاس پایه
```dart
class Person {
  String name;
  int age;

  Person(this.name, this.age);   // constructor

  void greet() {
    print('Hello, I am $name, $age years old');
  }
}

void main() {
  var p = Person('Ali', 30);
  p.greet();
}
```

### فیلدها و متدها
- فیلد: `String name` — state
- متد: `void greet()` — behavior
- `this.name` برای دسترسی به فیلد

### constructor ساده
```dart
Person(this.name, this.age);           // positional
Person({required this.name, this.age}); // named
```

## کد مهم

`src/main.dart` — کلاس Person و Dog با فیلد/متد.

## خطاهای رایج
- `name` بدون `this.` در constructor → خطای assign
- فراموش کردن `new` — در Dart 2+ `new` اختیاری است
- فیلد بدون initializer و بدون constructor → late یا nullable

## جمع‌بندی
- `class` برای تعریف type
- فیلدها state، متدها behavior
- constructor برای ساخت object
- `this` برای instance members

**جلسهٔ بعد:** سازنده‌ها و Encapsulation.
