# پاسخ تمرین‌های جلسه ۲۵

## آسان
```dart
var nums = [1,2,3,4,5];
var strings = nums.map((e) => e.toString()).toList();
var evens = nums.where((e) => e.isEven).toList();
```

## متوسط
```dart
var nums = [1,2,3,4,5];
var product = nums.fold(1, (a,b) => a * b);

var words = 'hello world hello dart world'.split(' ');
var freq = <String, int>{};
for (var w in words) {
  freq[w] = (freq[w] ?? 0) + 1;
}
```

## سخت
```dart
import 'dart:collection';
var queue = Queue<int>()..addAll([1,2,3]);
while (queue.isNotEmpty) {
  var n = queue.removeFirst();
  print(n);
  queue.add(n * 2);   // BFS-like
}

var common = list1.toSet().intersection(list2.toSet());
```
