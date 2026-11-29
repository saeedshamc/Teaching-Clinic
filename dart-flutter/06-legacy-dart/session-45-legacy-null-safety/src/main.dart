// Legacy Dart: Null Safety Migration — جلسه ۴۵
// اجرا: dart run src/main.dart

// ---------- قبل از null safety (Dart 2) ----------
// این کد در Dart 2 بدون null safety کار می‌کرد:
//
// class User {
//   String name; // می‌توانست null باشد
//   int age;
//   User(this.name, this.age);
// }
//
// void printUser(User user) {
//   print('${user.name} is ${user.age}'); // اگر name null باشد → crash
// }

// ---------- بعد از null safety (Dart 2.12+) ----------

// ---------- Example 1: Nullable fields ----------
class User {
  final String name;
  final int? age; // nullable — ممکن است null باشد
  final String? email;

  User(this.name, {this.age, this.email});

  String get displayName => name;
  String get displayAge => age?.toString() ?? 'Unknown';
}

// ---------- Example 2: Null-aware operators ----------
String? maybeNull() => null;

void nullAwareOperators() {
  var value = maybeNull();

  // ?. — null-aware access
  print('value?.length: ${value?.length}');

  // ?? — null coalescing
  print('value ?? "default": ${value ?? 'default'}');

  // ??= — null-aware assignment
  var x = value;
  x ??= 'assigned';
  print('x after ??=: $x');

  // ! — force unwrap (خطرناک — فقط وقتی مطمئن هستید)
  var nonNull = 'hello';
  print('nonNull!.length: ${nonNull.length}');
}

// ---------- Example 3: Type promotion ----------
void typePromotion(User? user) {
  if (user != null) {
    // user اینجا non-nullable است — type promotion
    print('User: ${user.name}');
  } else {
    print('User is null');
  }
}

// ---------- Example 4: late keyword ----------
class Config {
  late final String apiKey; // مقداردهی بعداً
  late int cacheSize;

  void initialize(String key) {
    apiKey = key;
    cacheSize = 100;
  }
}

// ---------- Example 5: Migration patterns ----------
// قدیمی: String getName() => _name; // _name می‌توانست null باشد
// جدید: String getName() => _name ?? 'Unknown'; // safe default

class LegacyUser {
  final String? _name;
  LegacyUser(this._name);

  // Migration: safe getter
  String get name => _name ?? 'Unknown';

  // Migration: nullable getter
  String? get nameOrNull => _name;
}

void main() {
  // ---------- nullable fields ----------
  print('--- Nullable fields ---');
  var user1 = User('Ali', age: 25, email: 'ali@test.com');
  var user2 = User('Sara'); // age و email null هستند

  print('User1: ${user1.displayName}, ${user1.displayAge}');
  print('User2: ${user2.displayName}, ${user2.displayAge}');

  // ---------- null-aware operators ----------
  print('\n--- Null-aware operators ---');
  nullAwareOperators();

  // ---------- type promotion ----------
  print('\n--- Type promotion ---');
  typePromotion(user1);
  typePromotion(null);

  // ---------- late ----------
  print('\n--- late ---');
  var config = Config();
  config.initialize('secret');
  print('API Key: ${config.apiKey}');

  // ---------- migration patterns ----------
  print('\n--- Migration patterns ---');
  var legacy1 = LegacyUser('Reza');
  var legacy2 = LegacyUser(null);
  print('Legacy1: ${legacy1.name}');
  print('Legacy2: ${legacy2.name} (was null, now safe)');

  print('\nDone');
}
