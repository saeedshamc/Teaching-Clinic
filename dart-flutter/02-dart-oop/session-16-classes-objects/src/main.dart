// کلاس و آبجکت — جلسه ۱۶
// اجرا: dart run src/main.dart

class Person {
  String name;
  int age;

  Person(this.name, this.age);

  void greet() {
    print('Hello, I am $name, $age years old');
  }

  bool isAdult() => age >= 18;
}

class Dog {
  String name;
  String breed;

  Dog(this.name, this.breed);

  void bark() => print('$name ($breed) says woof!');
}

void main() {
  var p1 = Person('Ali', 30);
  var p2 = Person('Sara', 25);
  p1.greet();
  p2.greet();
  print('p1 is adult: ${p1.isAdult()}');

  var dog = Dog('Rex', 'Labrador');
  dog.bark();

  // لیستی از آبجکت‌ها
  var people = [Person('Reza', 40), Person('Mina', 22)];
  for (var p in people) {
    p.greet();
  }
}
