# جلسه ۲۰ — کلاس‌های انتزاعی (Abstract) در Dart

## اهداف یادگیری
- `abstract class` را تعریف کنید
- متدهای abstract و concrete را بشناسید
- `implements` برای interface-like behavior

## پیش‌نیازها
- جلسهٔ ۱۹

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### abstract class
```dart
abstract class Shape {
  double get area;                    // abstract — بدون body
  void describe() => print('area: $area');  // concrete
}

class Circle extends Shape {
  double r;
  Circle(this.r);
  @override double get area => 3.14159 * r * r;
}
```

### implements (interface)
```dart
abstract class Drawable {
  void draw();
}

class Circle implements Drawable {
  @override void draw() => print('drawing circle');
}
```

### abstract vs interface
- `extends` → is-a + code reuse
- `implements` → can-do contract — باید همه متدها را پیاده کنید

## کد مهم

`src/main.dart` — abstract Shape/Drawable.

## خطاها
- instantiate کردن abstract class → compile error
- `implements` بدون پیاده‌سازی همه متدها → error
- `extends` abstract → باید concrete متدها را داشته باشد یا abstract باشد

## جمع‌بندی
- `abstract class` برای partial implementation
- `abstract` members بدون body
- `implements` برای contract
- `extends` برای inheritance + reuse

**جلسهٔ بعد:** اینترفیس‌ها.
