// سیستم باغ‌وحش — پاسخ پروژهٔ جلسه ۱۸
class Animal {
  String name;
  int age;
  Animal(this.name, this.age);
  void speak() => print('$name speaks');
  void eat() => print('$name eats');
}

class Lion extends Animal {
  Lion(String name, int age) : super(name, age);
  @override void speak() => print('Lion $name says ROAR!');
  @override void eat() => print('Lion $name eats meat');
}

class Elephant extends Animal {
  Elephant(String name, int age) : super(name, age);
  @override void speak() => print('Elephant $name trumpets!');
  @override void eat() => print('Elephant $name eats vegetation');
}

class Parrot extends Animal {
  Parrot(String name, int age) : super(name, age);
  @override void speak() => print('Parrot $name says HELLO!');
  @override void eat() => print('Parrot $name eats seeds');
}

void main() {
  var animals = <Animal>[
    Lion('Simba', 5),
    Elephant('Dumbo', 10),
    Parrot('Rio', 2),
  ];
  for (var a in animals) {
    print('${a.name} (${a.age} years):');
    a.speak();
    a.eat();
  }
}
