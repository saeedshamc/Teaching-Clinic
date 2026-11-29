// Mixin — جلسه ۲۲
// اجرا: dart run src/main.dart

// ---------- mixinهای پایه ----------
mixin Logger {
  void log(String msg) => print('[LOG] $msg');
}

mixin Swimmer {
  void swim() => print('swimming');
}

mixin Flyer {
  void fly() => print('flying');
}

mixin Walker {
  void walk() => print('walking');
}

mixin Quacker {
  void quack() => print('quack quack!');
}

// ---------- کلاس‌ها با mixin ----------
class Duck with Swimmer, Flyer, Walker, Quacker, Logger {
  void perform() {
    log('Duck performing');
    swim();
    fly();
    walk();
    quack();
  }
}

class Robot with Walker, Logger {
  void perform() {
    log('Robot performing');
    walk();
  }
}

class Fish with Swimmer, Logger {
  void perform() {
    log('Fish performing');
    swim();
  }
}

// ---------- on constraint ----------
abstract class Animal {
  String get name;
}

mixin PetMixin on Animal {
  void bePet() => print('${name} enjoys being petted');
}

class Dog extends Animal with PetMixin {
  @override String get name => 'Dog';
}

void main() {
  print('--- Duck ---');
  Duck().perform();

  print('--- Robot ---');
  Robot().perform();

  print('--- Fish ---');
  Fish().perform();

  print('--- Pet ---');
  Dog().bePet();
}
