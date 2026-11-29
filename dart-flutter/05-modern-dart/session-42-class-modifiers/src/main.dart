// Class Modifiers — جلسه ۴۲
// اجرا: dart run src/main.dart

// ---------- normal class ----------
class Animal {
  final String name;
  Animal(this.name);
  void speak() => print('$name speaks');
}

// ---------- final class ----------
final class FinalAnimal {
  final String name;
  FinalAnimal(this.name);
}

// در همان library می‌توان extend کرد
final class Dog extends FinalAnimal {
  Dog(super.name);
  void bark() => print('$name barks');
}

// ---------- base class ----------
base class Vehicle {
  void drive() => print('Driving');
}

final class Car extends Vehicle {
  @override
  void drive() => print('Car driving');
}

// ---------- interface class ----------
abstract interface class Repository {
  Future<List<dynamic>> getAll();
  Future<dynamic> getById(int id);
}

final class UserRepository implements Repository {
  @override
  Future<List<dynamic>> getAll() async => ['user1', 'user2'];
  @override
  Future<dynamic> getById(int id) async => 'user$id';
}

// ---------- mixin class ----------
base mixin class Logger {
  void log(String message) => print('[LOG] $message');
}

final class Service with Logger {
  void doWork() {
    log('Doing work');
  }
}

// هم می‌تواند extend شود
final class AdvancedLogger extends Logger {
  void logError(String error) => log('ERROR: $error');
}

void main() async {
  // ---------- normal class ----------
  print('--- Normal class ---');
  var animal = Animal('Generic');
  animal.speak();

  // ---------- final class ----------
  print('\n--- Final class ---');
  var dog = Dog('Rex');
  dog.bark();

  // ---------- base class ----------
  print('\n--- Base class ---');
  var car = Car();
  car.drive();

  // ---------- interface class ----------
  print('\n--- Interface class ---');
  Repository repo = UserRepository();
  var users = await repo.getAll();
  print('Users: $users');
  var user = await repo.getById(1);
  print('User: $user');

  // ---------- mixin class ----------
  print('\n--- Mixin class ---');
  var service = Service();
  service.doWork();

  var logger = AdvancedLogger();
  logger.logError('Something failed');

  print('\nDone');
}
