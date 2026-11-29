// سازنده‌ها و Encapsulation — جلسه ۱۷
// اجرا: dart run src/main.dart

class Point {
  final int x, y;
  Point(this.x, this.y);
  Point.origin() : x = 0, y = 0;
  Point.fromList(List<int> c) : x = c[0], y = c[1];

  @override
  String toString() => 'Point($x, $y)';
}

class Person {
  final String name;
  final int age;
  Person(String rawName, int birthYear)
      : name = rawName.trim(),
        age = DateTime.now().year - birthYear;
}

class BankAccount {
  double _balance;
  BankAccount(this._balance);

  double get balance => _balance;

  set balance(double v) {
    if (v >= 0) _balance = v;
  }

  void deposit(double amount) {
    if (amount > 0) _balance += amount;
  }

  bool withdraw(double amount) {
    if (amount > 0 && amount <= _balance) {
      _balance -= amount;
      return true;
    }
    return false;
  }

  @override
  String toString() => 'BankAccount(balance: $_balance)';
}

void main() {
  var p1 = Point(3, 4);
  var p2 = Point.origin();
  var p3 = Point.fromList([7, 8]);
  print('$p1, $p2, $p3');

  var person = Person('  Ali  ', 1995);
  print('${person.name}, age ${person.age}');

  var acc = BankAccount(1000);
  print('balance: ${acc.balance}');
  acc.deposit(500);
  print('after deposit: ${acc.balance}');
  acc.withdraw(200);
  print('after withdraw: ${acc.balance}');
  acc.balance = -100;   // setter رد می‌کند
  print('after invalid set: ${acc.balance}');
}
