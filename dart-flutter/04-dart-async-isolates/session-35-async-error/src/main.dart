// مدیریت خطای Async — جلسه ۳۵
// اجرا: dart run src/main.dart
import 'dart:async';

Future<int> fetchData(bool fail) async {
  await Future.delayed(Duration(milliseconds: 100));
  if (fail) throw Exception('Fetch failed');
  return 42;
}

Stream<int> numberStream(bool fail) async* {
  yield 1;
  await Future.delayed(Duration(milliseconds: 50));
  if (fail) throw Exception('Stream error');
  yield 2;
  yield 3;
}

void main() async {
  // ---------- try/catch with await ----------
  print('--- try/catch ---');
  try {
    var result = await fetchData(true);
    print('Result: $result');
  } catch (e) {
    print('Caught: $e');
  }

  // ---------- .then/.catchError ----------
  print('\n--- .catchError ---');
  fetchData(false)
      .then((v) => print('Success: $v'))
      .catchError((e) => print('Error: $e'));

  fetchData(true)
      .then((v) => print('Success: $v'))
      .catchError((e) => print('Error: $e'));

  // ---------- Future.wait with error ----------
  print('\n--- Future.wait ---');
  try {
    var results = await Future.wait([fetchData(false), fetchData(false)]);
    print('All results: $results');
  } catch (e) {
    print('Batch failed: $e');
  }

  try {
    var results = await Future.wait([fetchData(false), fetchData(true)]);
    print('Results: $results');
  } catch (e) {
    print('One failed: $e');
  }

  // ---------- Stream error handling ----------
  print('\n--- Stream errors ---');
  try {
    await for (var n in numberStream(true)) {
      print('Got: $n');
    }
  } catch (e) {
    print('await-for caught: $e');
  }

  numberStream(true).listen(
    (n) => print('Value: $n'),
    onError: (e) => print('Stream error: $e'),
    onDone: () => print('Done'),
    cancelOnError: false,
  );
  await Future.delayed(Duration(milliseconds: 200));

  // ---------- runZonedGuarded ----------
  print('\n--- runZonedGuarded ---');
  await runZonedGuarded(() async {
    await Future.delayed(Duration(milliseconds: 50));
    throw Exception('Async uncaught');
  }, (error, stack) {
    print('Zone caught: $error');
  });

  print('\nDone');
}
