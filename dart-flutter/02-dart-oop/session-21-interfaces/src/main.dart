// اینترفیس‌ها — جلسه ۲۱
// اجرا: dart run src/main.dart

// ---------- interfaces ----------
abstract class Flyable {
  void fly();
}

abstract class Swimmable {
  void swim();
}

abstract class Walkable {
  void walk();
}

abstract class Quackable {
  void quack();
}

// ----------implementations----------
class Duck implements Flyable, Swimmable, Walkable, Quackable {
  @override void fly() => print('Duck flying');
  @override void swim() => print('Duck swimming');
  @override void walk() => print('Duck walking');
  @override void quack() => print('Duck: quack quack!');
}

class Robot implements Flyable, Walkable {
  @override void fly() => print('Robot flying with rotors');
  @override void walk() => print('Robot walking on legs');
}

class Fish implements Swimmable {
  @override void swim() => print('Fish swimming');
}

// ---------- function taking interfaces ----------
void makeItFly(Flyable f) => f.fly();
void makeItSwim(Swimmable s) => s.swim();

void main() {
  var duck = Duck();
  var robot = Robot();
  var fish = Fish();

  print('--- Duck ---');
  duck.fly(); duck.swim(); duck.walk(); duck.quack();

  print('--- Robot ---');
  robot.fly(); robot.walk();

  print('--- Fish ---');
  fish.swim();

  print('--- Polymorphic interface calls ---');
  var flyers = <Flyable>[duck, robot];
  for (var f in flyers) makeItFly(f);

  var swimmers = <Swimmable>[duck, fish];
  for (var s in swimmers) makeItSwim(s);
}
