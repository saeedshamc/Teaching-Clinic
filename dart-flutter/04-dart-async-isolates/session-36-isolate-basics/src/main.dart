// Isolate Basics — جلسه ۳۶
// اجرا: dart run src/main.dart
import 'dart:async';
import 'dart:isolate';

int heavyComputation(int n) {
  var result = 0;
  for (var i = 0; i < n; i++) {
    result += i * i;
  }
  return result;
}

void worker(SendPort sendPort) {
  var result = heavyComputation(50000000);
  sendPort.send(result);
  Isolate.exit(sendPort, null);
}

void workerWithError(SendPort sendPort) {
  try {
    throw Exception('Worker failed');
  } catch (e) {
    sendPort.send('Error: $e');
  }
  Isolate.exit(sendPort, null);
}

void workerSmall(SendPort sendPort) {
  sendPort.send(heavyComputation(5000000));
  Isolate.exit(sendPort, null);
}

Future<dynamic> runWorker(void Function(SendPort) fn) async {
  var port = ReceivePort();
  await Isolate.spawn(fn, port.sendPort);
  return port.first;
}

void main() async {
  // ---------- basic isolate ----------
  print('--- Basic isolate ---');
  var receivePort = ReceivePort();
  var isolate = await Isolate.spawn(worker, receivePort.sendPort);
  var result = await receivePort.first;
  print('Isolate result: $result');
  print('Isolate debugName: ${isolate.debugName}');
  receivePort.close();

  // ---------- multiple isolates ----------
  print('\n--- Multiple isolates ---');
  var startTime = DateTime.now();
  var results = await Future.wait([
    runWorker(workerSmall),
    runWorker(workerSmall),
    runWorker(workerSmall),
  ]);
  var elapsed = DateTime.now().difference(startTime).inMilliseconds;
  print('Parallel results: $results in ${elapsed}ms');

  // ---------- error handling ----------
  print('\n--- Error handling ---');
  var errorResult = await runWorker(workerWithError);
  print('Error result: $errorResult');

  // ---------- current isolate ----------
  print('\n--- Current isolate ---');
  print('Main isolate: ${Isolate.current.debugName}');

  print('\nDone');
}
