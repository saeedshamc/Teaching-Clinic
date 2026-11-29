// Future — جلسه ۳۱
// اجرا: dart run src/main.dart

Future<String> fetchUser() async {
  await Future.delayed(Duration(milliseconds: 500));
  return 'Ali';
}

Future<int> fetchScore() async {
  await Future.delayed(Duration(milliseconds: 300));
  return 95;
}

Future<List<String>> fetchOrders() async {
  await Future.delayed(Duration(milliseconds: 400));
  return ['order1', 'order2', 'order3'];
}

Future<String> fetchWithError() async {
  await Future.delayed(Duration(milliseconds: 200));
  throw Exception('Network error');
}

void main() async {
  // ---------- basic await ----------
  print('--- Basic await ---');
  var name = await fetchUser();
  print('User: $name');

  // ---------- parallel ----------
  print('\n--- Parallel ---');
  var results = await Future.wait([fetchUser(), fetchScore()]);
  print('Results: $results');

  // ---------- .then chaining ----------
  print('\n--- .then chaining ---');
  fetchUser()
      .then((n) => print('Then got: $n'))
      .catchError((e) => print('Error: $e'));

  // ---------- error handling ----------
  print('\n--- Error handling ---');
  try {
    var data = await fetchWithError();
    print('Data: $data');
  } catch (e) {
    print('Caught: $e');
  }

  // ---------- Future.value ----------
  print('\n--- Future.value ---');
  var immediate = await Future.value('immediate');
  print('Immediate: $immediate');

  // ---------- sequential ----------
  print('\n--- Sequential ---');
  var user = await fetchUser();
  var score = await fetchScore();
  print('User: $user, Score: $score');
}
