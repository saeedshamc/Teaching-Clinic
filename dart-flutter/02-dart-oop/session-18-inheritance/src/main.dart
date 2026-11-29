// ارث‌بری — جلسه ۱۸
// اجرا: dart run src/main.dart

class Animal {
  String name;
  Animal(this.name);
  void speak() => print('$name makes a sound');
}

class Dog extends Animal {
  Dog(String name) : super(name);
  @override
  void speak() => print('$name barks!');
}

class Cat extends Animal {
  Cat(String name) : super(name);
  @override
  void speak() => print('$name meows!');
}

class Vehicle {
  String brand;
  Vehicle(this.brand);
  void start() => print('$brand started');
}

class Car extends Vehicle {
  int doors;
  Car(String brand, this.doors) : super(brand);
  @override
  void start() {
    super.start();
    print('  $doors doors closed');
  }
}

class Bicycle extends Vehicle {
  Bicycle(String brand) : super(brand);
  @override
  void start() => print('$brand pedaling!');
}

void main() {
  var animals = <Animal>[Dog('Rex'), Cat('Tom'), Animal('Generic')];
  print('--- Animals ---');
  for (var a in animals) {
    a.speak();
  }

  var vehicles = <Vehicle>[Car('Toyota', 4), Bicycle('Giant'), Car('Honda', 2)];
  print('--- Vehicles ---');
  for (var v in vehicles) {
    v.start();
  }
}
