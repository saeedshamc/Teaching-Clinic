// Sealed Classes — جلسه ۴۱
// اجرا: dart run src/main.dart

// ---------- sealed class ----------
sealed class Shape {
  double get area;
}

class Circle extends Shape {
  final double radius;
  Circle(this.radius);
  @override
  double get area => 3.14159 * radius * radius;
}

class Rectangle extends Shape {
  final double width, height;
  Rectangle(this.width, this.height);
  @override
  double get area => width * height;
}

class Triangle extends Shape {
  final double base, height;
  Triangle(this.base, this.height);
  @override
  double get area => 0.5 * base * height;
}

// ---------- sealed class for UI states ----------
sealed class AsyncState<T> {}
class Loading<T> extends AsyncState<T> {}
class Success<T> extends AsyncState<T> {
  final T data;
  Success(this.data);
}
class Error<T> extends AsyncState<T> {
  final String message;
  Error(this.message);
}

// ---------- functions ----------
double describeArea(Shape shape) {
  return switch (shape) {
    Circle(radius: var r) => 3.14159 * r * r,
    Rectangle(width: var w, height: var h) => w * h,
    Triangle(base: var b, height: var h) => 0.5 * b * h,
  };
}

String describeState(AsyncState<dynamic> state) {
  return switch (state) {
    Loading() => 'Loading...',
    Success(data: var d) => 'Success: $d',
    Error(message: var m) => 'Error: $m',
  };
}

String describeShapeWithWhen(Shape shape) {
  return switch (shape) {
    Circle(radius: var r) when r > 10 => 'Big circle (r=$r)',
    Circle(radius: var r) => 'Small circle (r=$r)',
    Rectangle(width: var w, height: var h) when w == h => 'Square ${w}x$h',
    Rectangle(width: var w, height: var h) => 'Rectangle ${w}x$h',
    Triangle(base: var b, height: var h) => 'Triangle base=$b height=$h',
  };
}

void main() {
  // ---------- shapes ----------
  print('--- Shapes ---');
  var shapes = [
    Circle(5),
    Circle(15),
    Rectangle(3, 4),
    Rectangle(5, 5),
    Triangle(6, 8),
  ];

  for (var shape in shapes) {
    print('${shape.runtimeType}: ${describeShapeWithWhen(shape)}');
    print('  Area: ${describeArea(shape).toStringAsFixed(2)}');
  }

  // ---------- async states ----------
  print('\n--- Async States ---');
  var states = <AsyncState<dynamic>>[
    Loading<int>(),
    Success<int>(42),
    Success<String>('Hello'),
    Error<int>('Network error'),
  ];

  for (var state in states) {
    print(describeState(state));
  }

  // ---------- exhaustive check ----------
  print('\n--- Exhaustive check ---');
  // Compiler چک می‌کند که همهٔ subtypes cover شده‌اند
  // اگر Triangle را فراموش کنیم، compiler error می‌دهد
  print('All shapes handled correctly');
}
