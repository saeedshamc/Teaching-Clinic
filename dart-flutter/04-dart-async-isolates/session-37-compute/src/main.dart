// compute / Isolate.spawn — جلسه ۳۷
// اجرا: dart run src/main.dart
// نکته: compute فقط در Flutter کار می‌کند — اینجا Isolate.spawn را برای pure Dart نشان می‌دهیم
import 'dart:async';
import 'dart:isolate';

// ---------- top-level functions for isolate ----------
int processData(int n) {
  var result = 0;
  for (var i = 0; i < n; i++) {
    result += i * i;
  }
  return result;
}

List<int> processList(List<int> data) {
  return data.map((x) => x * x).toList();
}

String processString(String input) {
  return input.toUpperCase().split('').reversed.join();
}

// نکته: در Flutter از package:flutter/foundation.dart → compute(callback, message)
// استفاده می‌شود که خودش این plumbing را انجام می‌دهد. compute فقط top-level
// function می‌پذیرد چون Function object قابل ارسال بین isolateها نیست.
// در pure Dart همین Isolate.spawn را مستقیم به‌کار می‌بریم.

// ---------- simple isolate usage ----------
Future<int> runComputation(int n) async {
  var port = ReceivePort();
  await Isolate.spawn(_computationWorker, _ComputationMessage(n, port.sendPort));
  return await port.first as int;
}

class _ComputationMessage {
  final int n;
  final SendPort replyPort;
  _ComputationMessage(this.n, this.replyPort);
}

void _computationWorker(_ComputationMessage msg) {
  var result = processData(msg.n);
  msg.replyPort.send(result);
  Isolate.exit(msg.replyPort, null);
}

void main() async {
  // ---------- simple computation ----------
  print('--- Simple computation ---');
  var result = await runComputation(10000000);
  print('Result: $result');

  // ---------- parallel computations ----------
  print('\n--- Parallel ---');
  var startTime = DateTime.now();
  var results = await Future.wait([
    runComputation(5000000),
    runComputation(10000000),
    runComputation(15000000),
  ]);
  var elapsed = DateTime.now().difference(startTime).inMilliseconds;
  print('Results: $results in ${elapsed}ms');

  // ---------- process different data types ----------
  print('\n--- Data types ---');
  print('List processed: ${processList([1, 2, 3, 4, 5])}');
  print('String processed: ${processString('hello')}');

  print('\nDone');
}
