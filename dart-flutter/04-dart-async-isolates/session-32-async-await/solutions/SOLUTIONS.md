# پاسخ تمرین‌های جلسه ۳۲

## آسان
```dart
void main() async {
  await Future.delayed(Duration(seconds: 1));
  print('done');
}
```

## متوسط
```dart
var results = await Future.wait([task1(), task2(), task3()]);

try {
  var data = await riskyTask();
} catch (e) {
  print('Error: $e');
}
```

## سخت
```dart
// sequential
for (var item in items) {
  await process(item);
}

// parallel
await Future.wait(items.map((i) => process(i)));
```
