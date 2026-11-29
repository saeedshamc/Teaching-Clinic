# پاسخ تمرین‌های جلسه ۲۰

## آسان
```dart
abstract class Vehicle {
  void start();
  void stop();
}
class Car implements Vehicle {
  @override void start() => print('car starting');
  @override void stop() => print('car stopping');
}
```

## متوسط
```dart
abstract class Drawable {
  void draw();
  void resize(double factor);
}

abstract class Shape {
  double get area;
  double get perimeter => 0;   // concrete default
}
```

## سخت
```dart
abstract class Readable { String read(); }
abstract class Writable { void write(String s); }
class File implements Readable, Writable {
  @override String read() => 'content';
  @override void write(String s) => print('writing $s');
}

abstract class Shape {
  factory Shape(String type) {
    switch (type) {
      case 'circle': return Circle(1);
      default: return Rectangle(1,1);
    }
  }
}
```
