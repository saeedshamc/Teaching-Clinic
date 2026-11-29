// Records — جلسه ۳۹
// اجرا: dart run src/main.dart

// ---------- positional records ----------
(int, String) getPoint() => (10, 'origin');

// ---------- named records ----------
typedef UserRecord = ({String name, int age, bool isActive});

UserRecord getUser() => (name: 'Ali', age: 25, isActive: true);

void main() {
  // ---------- positional ----------
  print('--- Positional ---');
  var point = (10, 20);
  print('point: ($point)');
  print('x: ${point.$1}, y: ${point.$2}');

  var coord = getPoint();
  print('coord: ${coord.$1}, ${coord.$2}');

  // ---------- named ----------
  print('\n--- Named ---');
  var user = getUser();
  print('user: ${user.name}, ${user.age}, ${user.isActive}');

  var user2 = (name: 'Sara', age: 30, isActive: false);
  print('user2: ${user2.name}, ${user2.age}, ${user2.isActive}');

  // ---------- record equality ----------
  print('\n--- Equality ---');
  var a = (1, 'hello');
  var b = (1, 'hello');
  var c = (1, 'world');
  print('a == b: ${a == b}'); // true
  print('a == c: ${a == c}'); // false

  var u1 = (name: 'Ali', age: 25);
  var u2 = (name: 'Ali', age: 25);
  print('u1 == u2: ${u1 == u2}'); // true

  // ---------- destructuring ----------
  print('\n--- Destructuring ---');
  var (x, y) = (10, 20);
  print('x: $x, y: $y');

  var (firstName, lastName) = ('John', 'Doe');
  print('Name: $firstName $lastName');

  // Named destructuring — record pattern باید همهٔ fieldها را پوشش دهد
  var (:name, :age, :isActive) = user;
  print('Destructured: $name is $age (active: $isActive)');

  // ---------- records in collections ----------
  print('\n--- Collections ---');
  var points = [(0, 0), (1, 1), (2, 2)];
  for (var (px, py) in points) {
    print('Point: ($px, $py)');
  }

  var users = [
    (name: 'Ali', age: 25),
    (name: 'Sara', age: 30),
    (name: 'Reza', age: 35),
  ];
  for (var u in users) {
    print('${u.name}: ${u.age}');
  }

  // ---------- record in function ----------
  print('\n--- Function ---');
  var result = processPoint((5, 10));
  print('Result: $result');

  var userResult = processUser((name: 'Test', age: 20, isActive: true));
  print('User result: $userResult');
}

// ---------- functions with records ----------
(int, int) processPoint((int, int) point) {
  return (point.$1 * 2, point.$2 * 2);
}

String processUser(UserRecord user) {
  return '${user.name} (${user.age}) - ${user.isActive ? "Active" : "Inactive"}';
}
