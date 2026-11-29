# پاسخ تمرین‌های جلسه ۱۶

## آسان
```dart
class Car {
  String brand, model;
  Car(this.brand, this.model);
  void drive() => print('$brand $model is driving');
}
void main() {
  var c1 = Car('Toyota', 'Camry');
  var c2 = Car('Honda', 'Civic');
  c1.drive(); c2.drive();
}
```

## متوسط
```dart
class Student {
  String name;
  List<int> grades;
  Student(this.name, this.grades);
  double average() => grades.reduce((a, b) => a + b) / grades.length;
}
void main() {
  var s = Student('Ali', [90, 85, 92]);
  print('${s.name}: ${s.average()}');
}
```

## سخت
```dart
class BankAccount {
  double balance;
  BankAccount(this.balance);
  void deposit(double amount) => balance += amount;
  bool withdraw(double amount) {
    if (amount > balance) return false;
    balance -= amount;
    return true;
  }
  @override
  String toString() => 'BankAccount(balance: $balance)';
}
```
