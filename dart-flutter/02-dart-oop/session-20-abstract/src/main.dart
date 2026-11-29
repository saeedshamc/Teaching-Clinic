// کلاس‌های انتزاعی — جلسه ۲۰
// اجرا: dart run src/main.dart

// ---------- abstract class ----------
abstract class Shape {
  double get area;   // abstract
  void describe() => print('Shape area: ${area.toStringAsFixed(2)}');  // concrete
}

class Circle extends Shape {
  double r;
  Circle(this.r);
  @override double get area => 3.14159 * r * r;
}

class Rectangle extends Shape {
  double w, h;
  Rectangle(this.w, this.h);
  @override double get area => w * h;
}

// ---------- interface-like ----------
abstract class Drawable {
  void draw();
  void highlight() => print('highlighted');   // default impl
}

class Square implements Drawable {
  double side;
  Square(this.side);
  @override void draw() => print('drawing square $side');
  @override void highlight() => print('square highlighted');
}

class Triangle implements Drawable {
  @override void draw() => print('drawing triangle');
  @override void highlight() => print('triangle highlighted');
}

// ---------- abstract با چند interface ----------
abstract class Animal {
  void speak();
}

abstract class Pet {
  void play();
}

class Dog implements Animal, Pet {
  @override void speak() => print('woof');
  @override void play() => print('fetching ball');
}

void main() {
  var shapes = <Shape>[Circle(5), Rectangle(4, 6)];
  print('--- Shapes ---');
  for (var s in shapes) s.describe();

  var drawables = <Drawable>[Square(3), Triangle()];
  print('--- Drawables ---');
  for (var d in drawables) {
    d.draw();
    d.highlight();
  }

  var dog = Dog();
  print('--- Dog ---');
  dog.speak();
  dog.play();
}
