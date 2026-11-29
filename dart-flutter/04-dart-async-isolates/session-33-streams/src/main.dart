// Stream — جلسه ۳۳
// اجرا: dart run src/main.dart
import 'dart:async';

// ---------- async* stream generator ----------
Stream<int> countStream() async* {
  for (var i = 1; i <= 5; i++) {
    await Future.delayed(Duration(milliseconds: 200));
    yield i;
  }
}

Stream<String> messageStream() async* {
  yield 'Hello';
  await Future.delayed(Duration(milliseconds: 300));
  yield 'World';
  await Future.delayed(Duration(milliseconds: 200));
  yield '!';
}

// ---------- stream from iterable ----------
Stream<int> fromList() => Stream.fromIterable([10, 20, 30, 40, 50]);

// ---------- periodic ----------
Stream<int> periodicCounter() =>
    Stream.periodic(Duration(milliseconds: 300), (i) => i);

void main() async {
  // ---------- await for ----------
  print('--- await for ---');
  await for (var value in countStream()) {
    print('Count: $value');
  }

  // ---------- listen ----------
  print('\n--- listen ---');
  var subscription = messageStream().listen((msg) {
    print('Message: $msg');
  }, onDone: () => print('Stream done'));
  await Future.delayed(Duration(seconds: 1));
  await subscription.cancel();

  // ---------- fromIterable ----------
  print('\n--- fromIterable ---');
  await for (var x in fromList()) {
    print('Value: $x');
  }

  // ---------- periodic with take ----------
  print('\n--- periodic ---');
  await for (var i in periodicCounter().take(5)) {
    print('Tick: $i');
  }
}
