// Gaming Character — پاسخ پروژهٔ جلسه ۲۲
class Character {
  String name;
  int health;
  Character(this.name, this.health);
}

mixin Jumpable {
  void jump() => print('jumping!');
}

mixin Flyable {
  void fly() => print('flying!');
}

mixin Swimmable {
  void swim() => print('swimming!');
}

class Hero extends Character with Jumpable, Flyable, Swimmable {
  Hero(String name) : super(name, 100);
  void perform() {
    print('$name abilities:');
    jump(); fly(); swim();
    print('health: $health');
  }
}

class Enemy extends Character with Jumpable {
  Enemy(String name) : super(name, 50);
  void perform() {
    print('$name abilities:');
    jump();
    print('health: $health');
  }
}

void main() {
  Hero('Aragorn').perform();
  Enemy('Orc').perform();
}
