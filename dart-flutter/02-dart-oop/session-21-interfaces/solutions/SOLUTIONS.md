# پاسخ تمرین‌های جلسه ۲۱

## آسان
```dart
abstract class Readable { String read(); }
abstract class Writable { void write(String s); }
class File implements Readable, Writable {
  @override String read() => 'data';
  @override void write(String s) => print('wrote $s');
}
```

## متوسط
```dart
abstract class Comparable2 {
  int compareTo(Object other);
}
class Student implements Comparable2 {
  String name; int grade;
  @override int compareTo(Object other) =>
      grade.compareTo((other as Student).grade);
}
```

## سخت
```dart
abstract class Callable { void call(String number); }
abstract class Browsable { void browse(String url); }
abstract class Photographable { void takePhoto(); }
class SmartPhone implements Callable, Browsable, Photographable {
  @override void call(String n) => print('calling $n');
  @override void browse(String u) => print('opening $u');
  @override void takePhoto() => print('click!');
}
```
