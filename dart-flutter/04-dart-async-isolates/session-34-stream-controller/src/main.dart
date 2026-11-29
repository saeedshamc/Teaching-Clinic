// StreamController — جلسه ۳۴
// اجرا: dart run src/main.dart
import 'dart:async';

void main() async {
  // ---------- basic StreamController ----------
  print('--- Basic ---');
  var controller = StreamController<int>();

  controller.stream.listen((value) {
    print('Got: $value');
  }, onDone: () => print('Stream closed'));

  controller.add(1);
  controller.add(2);
  controller.add(3);
  await Future.delayed(Duration(milliseconds: 100));
  await controller.close();

  // ---------- broadcast ----------
  print('\n--- Broadcast ---');
  var broadcast = StreamController<String>.broadcast();

  broadcast.stream.listen((msg) => print('Listener1: $msg'));
  broadcast.stream.listen((msg) => print('Listener2: $msg'));

  broadcast.add('Hello');
  broadcast.add('World');
  await Future.delayed(Duration(milliseconds: 100));
  await broadcast.close();

  // ---------- onListen/onCancel ----------
  print('\n--- Lifecycle ---');
  var lifecycle = StreamController<int>(
    onListen: () => print('onListen called'),
    onCancel: () => print('onCancel called'),
  );

  var sub = lifecycle.stream.listen((v) => print('Value: $v'));
  lifecycle.add(42);
  await Future.delayed(Duration(milliseconds: 100));
  await sub.cancel();
  await lifecycle.close();

  // ---------- error handling ----------
  print('\n--- Error handling ---');
  var errorController = StreamController<int>();
  errorController.stream.listen(
    (v) => print('Value: $v'),
    onError: (e) => print('Error: $e'),
  );
  errorController.add(1);
  errorController.addError('Something went wrong');
  errorController.add(2);
  await Future.delayed(Duration(milliseconds: 100));
  await errorController.close();
}
