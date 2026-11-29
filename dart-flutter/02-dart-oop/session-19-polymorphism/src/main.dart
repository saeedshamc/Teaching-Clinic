// چندریختی — جلسه ۱۹
// اجرا: dart run src/main.dart

abstract class Shape {
  double get area;
  void describe() => print('Shape area: $area');
}

class Circle extends Shape {
  double r;
  Circle(this.r);
  @override double get area => 3.14159 * r * r;
  @override void describe() => print('Circle(r=$r) area: $area');
}

class Rectangle extends Shape {
  double w, h;
  Rectangle(this.w, this.h);
  @override double get area => w * h;
  @override void describe() => print('Rectangle(${w}x$h) area: $area');
}

class Triangle extends Shape {
  double base, height;
  Triangle(this.base, this.height);
  @override double get area => 0.5 * base * height;
  @override void describe() => print('Triangle(base=$base,h=$height) area: $area');
}

void printArea(Shape s) => s.describe();

void checkType(Object obj) {
  if (obj is Circle) {
    print('It is a Circle with r=${obj.r}');   // promoted
  } else if (obj is Rectangle) {
    print('It is a Rectangle');
  } else {
    print('Unknown type: ${obj.runtimeType}');
  }
}

void main() {
  var shapes = <Shape>[Circle(5), Rectangle(4, 6), Triangle(3, 4)];
  print('--- Polymorphic calls ---');
  for (var s in shapes) {
    printArea(s);
  }

  print('\n--- is check ---');
  var s = shapes[0];
  if (s is Circle) {
    print('Circle radius: ${s.r}');
  }

  print('\n--- as cast ---');
  var c = s as Circle;
  print('Cast to Circle: r=${c.r}');

  print('\n--- checkType ---');
  checkType(Circle(2));
  checkType(Rectangle(3, 4));
  checkType('string');

  // function type
  int Function(int) doubler = (x) => x * 2;
  print('doubled: ${[1,2,3].map(doubler).toList()}');
}
