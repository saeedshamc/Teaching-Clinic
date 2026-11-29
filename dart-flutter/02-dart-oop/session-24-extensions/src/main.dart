// Extension Methods — جلسه ۲۴
// اجرا: dart run src/main.dart

// ---------- extension روی String ----------
extension StringExt on String {
  String get reversed => split('').reversed.join('');
  bool get isPalindrome => this == reversed;
  String capitalize() => isEmpty ? this : this[0].toUpperCase() + substring(1);
  int get wordCount => split(RegExp(r'\s+')).length;
  String get snakeCase => replaceAllMapped(
      RegExp(r'[A-Z]'), (m) => '_${m.group(0)!.toLowerCase()}');
}

// ---------- extension روی List ----------
extension ListExt<T> on List<T> {
  T? get firstOrNull => isEmpty ? null : first;
  T? get lastOrNull => isEmpty ? null : last;
  List<T> get evens => where((e) => e is num && (e as num).isEven).toList() as List<T>;
  T? get safeFirst => isEmpty ? null : first;
}

// ---------- extension روی num ----------
extension NumExt on num {
  num squared() => this * this;
  num cubed() => this * this * this;
  bool get isPositive => this > 0;
}

// ---------- extension روی custom class ----------
class Person {
  String first, last;
  int age;
  Person(this.first, this.last, this.age);
}

extension PersonExt on Person {
  String get fullName => '$first $last';
  bool get isAdult => age >= 18;
  String get display => '$fullName (${age}y)';
}

// ---------- extension با static ----------
extension StringStaticExt on String {
  static String repeat(String s, int n) => List.filled(n, s).join();
}

void main() {
  print('--- String extensions ---');
  print('hello'.reversed);          // olleh
  print('madam'.isPalindrome);     // true
  print('racecar'.isPalindrome);   // true
  print('hello world'.wordCount);  // 2
  print('helloWorld'.snakeCase);   // hello_world

  print('\n--- List extensions ---');
  var empty = <int>[];
  var nums = [1, 2, 3, 4, 5];
  print('empty.firstOrNull: ${empty.firstOrNull}');
  print('nums.firstOrNull: ${nums.firstOrNull}');
  print('nums.lastOrNull: ${nums.lastOrNull}');

  print('\n--- Num extensions ---');
  print('5.squared(): ${5.squared()}');
  print('3.cubed(): ${3.cubed()}');
  print('(-5).isPositive: ${(-5).isPositive}');

  print('\n--- Person extensions ---');
  var p = Person('Ali', 'Rezaei', 30);
  print('fullName: ${p.fullName}');
  print('isAdult: ${p.isAdult}');
  print('display: ${p.display}');

  print('\n--- Static extension ---');
  print(StringStaticExt.repeat('ab', 3));   // ababab
}
