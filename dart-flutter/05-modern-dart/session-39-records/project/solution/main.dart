// Coordinate System — پاسخ پروژهٔ جلسه ۳۹
import 'dart:math';

typedef Point = ({double x, double y});
typedef Rectangle = ({Point topLeft, Point bottomRight});

double distance(Point p1, Point p2) {
  return sqrt(pow(p2.x - p1.x, 2) + pow(p2.y - p1.y, 2));
}

double area(Rectangle rect) {
  var width = (rect.bottomRight.x - rect.topLeft.x).abs();
  var height = (rect.bottomRight.y - rect.topLeft.y).abs();
  return width * height;
}

bool contains(Rectangle rect, Point point) {
  return point.x >= rect.topLeft.x &&
      point.x <= rect.bottomRight.x &&
      point.y >= rect.topLeft.y &&
      point.y <= rect.bottomRight.y;
}

void main() {
  var p1 = (x: 0.0, y: 0.0);
  var p2 = (x: 10.0, y: 10.0);
  print('Distance: ${distance(p1, p2).toStringAsFixed(2)}');

  var rect = (
    topLeft: (x: 0.0, y: 0.0),
    bottomRight: (x: 10.0, y: 10.0),
  );
  print('Area: ${area(rect)}');
  print('Contains (5,5): ${contains(rect, (x: 5.0, y: 5.0))}');
  print('Contains (15,15): ${contains(rect, (x: 15.0, y: 15.0))}');
}
