# پاسخ تمرین‌های جلسه ۱۸

## آسان
```dart
class Bird extends Animal {
  Bird(String name) : super(name);
  void fly() => print('$name flies!');
}

class Dog extends Animal {
  @override
  void speak() {
    super.speak();
    print('  (and barks)');
  }
}
```

## متوسط
```dart
class Employee {
  String name; String role;
  Employee(this.name, this.role);
  void work() => print('$name ($role) working');
}
class Manager extends Employee {
  Manager(String name) : super(name, 'Manager');
  @override void work() { super.work(); print('  managing team'); }
}
class Developer extends Employee {
  Developer(String name) : super(name, 'Developer');
  @override void work() { super.work(); print('  writing code'); }
}
```

## سخت
```dart
class Shape {
  double get area => 0;
}
class Circle extends Shape {
  double r; Circle(this.r);
  @override double get area => 3.14159 * r * r;
}
```
