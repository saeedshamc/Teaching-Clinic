// Patterns — جلسه ۴۰
// اجرا: dart run src/main.dart

// ---------- sealed class for pattern matching ----------
sealed class Shape {}
class Circle extends Shape {
  final double radius;
  Circle(this.radius);
}
class Rectangle extends Shape {
  final double width, height;
  Rectangle(this.width, this.height);
}
class Triangle extends Shape {
  final double base, height;
  Triangle(this.base, this.height);
}

// ---------- type patterns ----------
void describeType(Object obj) {
  switch (obj) {
    case int():
      print('Integer: $obj');
    case String():
      print('String: "$obj"');
    case List<int>():
      print('List of int: $obj');
    case Map<String, dynamic>():
      print('Map: $obj');
    default:
      print('Unknown: ${obj.runtimeType}');
  }
}

// ---------- shape pattern ----------
double area(Shape shape) {
  return switch (shape) {
    Circle(radius: var r) => 3.14159 * r * r,
    Rectangle(width: var w, height: var h) => w * h,
    Triangle(base: var b, height: var h) => 0.5 * b * h,
  };
}

void main() {
  // ---------- type patterns ----------
  print('--- Type patterns ---');
  describeType(42);
  describeType('hello');
  describeType([1, 2, 3]);
  describeType({'key': 'value'});
  describeType(3.14);

  // ---------- sealed class pattern ----------
  print('\n--- Sealed class patterns ---');
  var shapes = [Circle(5), Rectangle(3, 4), Triangle(6, 8)];
  for (var shape in shapes) {
    print('${shape.runtimeType}: area = ${area(shape).toStringAsFixed(2)}');
  }

  // ---------- record patterns ----------
  print('\n--- Record patterns ---');
  var points = [
    (x: 0, y: 0),
    (x: 10, y: 20),
    (x: -5, y: 5),
  ];
  for (var point in points) {
    switch (point) {
      case (x: 0, y: 0):
        print('Origin');
      case (x: var x, y: var y) when x > 0 && y > 0:
        print('First quadrant: ($x, $y)');
      case (x: var x, y: var y):
        print('Other quadrant: ($x, $y)');
    }
  }

  // ---------- logical patterns ----------
  print('\n--- Logical patterns ---');
  var values = [5, 15, -3, 0, 100];
  for (var v in values) {
    var result = switch (v) {
      > 0 && < 10 => 'small positive',
      > 10 && < 50 => 'medium positive',
      < 0 => 'negative',
      0 => 'zero',
      _ => 'large',
    };
    print('$v: $result');
  }

  // ---------- if-case ----------
  print('\n--- if-case ---');
  var data = [1, 2, 3];
  if (data case [int a, int b, int c]) {
    print('List pattern: $a, $b, $c');
  }

  var user = (name: 'Ali', age: 25);
  if (user case (name: var n, age: var a)) {
    print('User: $n is $a');
  }

  // ---------- switch expression with return ----------
  print('\n--- Switch expression ---');
  int classify(int score) {
    return switch (score) {
      >= 90 => 4,
      >= 80 => 3,
      >= 70 => 2,
      >= 60 => 1,
      _ => 0,
    };
  }

  for (var score in [95, 85, 75, 65, 55]) {
    print('Score $score: grade ${classify(score)}');
  }
}
