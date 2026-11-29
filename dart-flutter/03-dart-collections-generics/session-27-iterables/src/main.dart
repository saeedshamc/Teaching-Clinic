// Iterable و Iterator — جلسه ۲۷
// اجرا: dart run src/main.dart

// ---------- lazy iterable ----------
Iterable<int> lazyDoubled(Iterable<int> nums) sync* {
  for (var n in nums) {
    yield n * 2;
  }
}

// ---------- sync* generator ----------
Iterable<int> countUp(int n) sync* {
  for (var i = 1; i <= n; i++) {
    yield i;
  }
}

Iterable<int> fibonacci(int n) sync* {
  int a = 0, b = 1;
  for (var i = 0; i < n; i++) {
    yield a;
    int next = a + b;
    a = b;
    b = next;
  }
}

Iterable<int> evens() sync* {
  var i = 0;
  while (true) {
    yield i;
    i += 2;
  }
}

Iterable<int> range(int start, int end) sync* {
  for (var i = start; i <= end; i++) {
    yield i;
  }
}

// ---------- yield* delegation ----------
Iterable<int> combined(Iterable<int> a, Iterable<int> b) sync* {
  yield* a;
  yield* b;
}

void main() {
  // ---------- lazy evaluation ----------
  print('--- Lazy iterable ---');
  var nums = [1, 2, 3, 4, 5];
  var doubled = nums.map((e) => e * 2);   // lazy
  print('doubled type: ${doubled.runtimeType}');
  print('doubled: ${doubled.toList()}');

  // ---------- sync* generators ----------
  print('\n--- Generators ---');
  print('countUp(5): ${countUp(5).toList()}');
  print('fibonacci(10): ${fibonacci(10).toList()}');
  print('range(3,7): ${range(3, 7).toList()}');

  // ---------- infinite iterable (take) ----------
  print('\n--- Infinite iterable ---');
  print('evens take 5: ${evens().take(5).toList()}');

  // ---------- yield* ----------
  print('\n--- Combined ---');
  print('combined([1,2],[3,4]): ${combined([1,2],[3,4]).toList()}');

  // ---------- custom iterator ----------
  print('\n--- Iterator ---');
  var list = [10, 20, 30];
  var it = list.iterator;
  while (it.moveNext()) {
    print('current: ${it.current}');
  }

  // ---------- lazy with side effects ----------
  print('\n--- Side effects ---');
  var evaluated = <int>[];
  var lazy = nums.map((e) {
    evaluated.add(e);
    return e * 10;
  });
  print('before iteration: $evaluated');
  print('first: ${lazy.first}');
  print('after first: $evaluated');
  print('all: ${lazy.toList()}');
  print('after all: $evaluated');
}
