// Misc Modern Dart — جلسه ۴۴
// اجرا: dart run src/main.dart

// ---------- late ----------
class Config {
  late final String apiKey;
  late int cacheSize;

  void initialize(String key) {
    apiKey = key;
    cacheSize = 100;
  }
}

// ---------- super parameters ----------
class Animal {
  final String name;
  Animal(this.name);
  void speak() => print('$name speaks');
}

class Dog extends Animal {
  final String breed;
  Dog(super.name, this.breed);
  void bark() => print('$name ($breed) barks');
}

// ---------- private named parameters ----------
class Point {
  final double _x;
  final double _y;

  Point({required double x, required double y})
      : _x = x, _y = y;

  double get x => _x;
  double get y => _y;

  double distanceTo(Point other) {
    var dx = _x - other._x;
    var dy = _y - other._y;
    return (dx * dx + dy * dy);
  }
}

// ---------- records in signatures ----------
(int, int) add((int, int) a, (int, int) b) {
  return (a.$1 + b.$1, a.$2 + b.$2);
}

(String, bool) validateEmail(String email) {
  var isValid = email.contains('@') && email.contains('.');
  return (isValid ? 'Valid' : 'Invalid', isValid);
}

void main() {
  // ---------- late ----------
  print('--- late ---');
  var config = Config();
  config.initialize('secret-key-123');
  print('API Key: ${config.apiKey}');
  print('Cache: ${config.cacheSize}');

  // ---------- super parameters ----------
  print('\n--- super parameters ---');
  var dog = Dog('Rex', 'Labrador');
  dog.speak();
  dog.bark();

  // ---------- private named parameters ----------
  print('\n--- Private named parameters ---');
  var p1 = Point(x: 0, y: 0);
  var p2 = Point(x: 3, y: 4);
  print('p1: (${p1.x}, ${p1.y})');
  print('Distance squared: ${p1.distanceTo(p2)}');

  // ---------- records in signatures ----------
  print('\n--- Records in signatures ---');
  var result = add((1, 2), (3, 4));
  print('add((1,2),(3,4)) = ${result.$1}, ${result.$2}');

  var emailResult = validateEmail('test@example.com');
  print('Email validation: ${emailResult.$1}');

  print('\nDone');
}
