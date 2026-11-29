// Rectangle — پاسخ پروژهٔ جلسه ۱۶
class Rectangle {
  double width, height;
  Rectangle(this.width, this.height);

  double area() => width * height;
  double perimeter() => 2 * (width + height);
  bool isSquare() => width == height;

  @override
  String toString() =>
      'Rectangle(${width}x$height) - Area: ${area()}, Perimeter: ${perimeter()}, Square: ${isSquare()}';
}

void main() {
  var r1 = Rectangle(5, 3);
  var r2 = Rectangle(4, 4);
  print(r1);
  print(r2);
}
