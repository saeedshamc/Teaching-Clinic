// کالکشن‌های پیشرفته — جلسه ۲۵
// اجرا: dart run src/main.dart
import 'dart:collection';

void main() {
  // ---------- List functional ----------
  var nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  print('map *2: ${nums.map((e) => e * 2).toList()}');
  print('where even: ${nums.where((e) => e.isEven).toList()}');
  print('fold sum: ${nums.fold(0, (a, b) => a + b)}');
  print('reduce sum: ${nums.reduce((a, b) => a + b)}');
  print('any > 9: ${nums.any((e) => e > 9)}');
  print('every > 0: ${nums.every((e) => e > 0)}');
  print('firstWhere > 8: ${nums.firstWhere((e) => e > 8, orElse: () => -1)}');
  print('take 3: ${nums.take(3).toList()}');
  print('skip 7: ${nums.skip(7).toList()}');

  // ---------- Set operations ----------
  var a = {1, 2, 3, 4, 5};
  var b = {4, 5, 6, 7, 8};
  print('\nSet union: ${a.union(b)}');
  print('Set intersection: ${a.intersection(b)}');
  print('Set difference: ${a.difference(b)}');

  // ---------- Map methods ----------
  var map = <String, int>{'a': 1, 'b': 2};
  map.putIfAbsent('c', () => 3);
  print('after putIfAbsent: $map');
  map.update('a', (v) => v + 10);
  print('after update: $map');
  var doubled = map.map((k, v) => MapEntry(k, v * 2));
  print('map *2: $doubled');
  print('containsKey a: ${map.containsKey('a')}');
  print('containsValue 12: ${map.containsValue(12)}');

  // ---------- Queue ----------
  var queue = Queue<int>();
  queue.add(1); queue.add(2); queue.add(3);
  print('\nQueue: ${queue.toList()}');
  print('removeFirst: ${queue.removeFirst()}');
  print('remaining: ${queue.toList()}');
}
