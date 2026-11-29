// async/await — جلسه ۳۲
// اجرا: dart run src/main.dart

Future<String> getUser() async {
  await Future.delayed(Duration(milliseconds: 200));
  return 'Ali';
}

Future<int> getScore() async {
  await Future.delayed(Duration(milliseconds: 300));
  return 95;
}

Future<List<String>> getOrders() async {
  await Future.delayed(Duration(milliseconds: 400));
  return ['order1', 'order2'];
}

Future<String> riskyTask() async {
  await Future.delayed(Duration(milliseconds: 100));
  throw Exception('Something failed');
}

Future<String> safeTask(bool shouldFail) async {
  await Future.delayed(Duration(milliseconds: 150));
  if (shouldFail) throw Exception('Failed');
  return 'success';
}

void main() async {
  // ---------- sequential ----------
  print('--- Sequential ---');
  var user = await getUser();
  var score = await getScore();
  print('User: $user, Score: $score');

  // ---------- parallel ----------
  print('\n--- Parallel ---');
  var results = await Future.wait([getUser(), getScore(), getOrders()]);
  print('Parallel results: $results');

  // ---------- error handling ----------
  print('\n--- Error handling ---');
  try {
    var data = await riskyTask();
    print('Data: $data');
  } catch (e) {
    print('Caught: $e');
  }

  // ---------- safe/unsafe ----------
  print('\n--- Safe vs Unsafe ---');
  try {
    var ok = await safeTask(false);
    print('Safe: $ok');
  } catch (e) {
    print('Safe error: $e');
  }
  try {
    var bad = await safeTask(true);
    print('Unsafe: $bad');
  } catch (e) {
    print('Unsafe error: $e');
  }

  // ---------- async loop ----------
  print('\n--- Async loop ---');
  for (var i = 1; i <= 3; i++) {
    var result = await safeTask(false);
    print('Task $i: $result');
  }
}
