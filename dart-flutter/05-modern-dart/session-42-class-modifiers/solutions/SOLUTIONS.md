# پاسخ تمرین‌های جلسه ۴۲

## آسان
```dart
final class Config {
  final String value;
  Config(this.value);
}
class AppConfig extends Config {
  AppConfig(super.value);
}

interface class Drawable {
  void draw();
}
class Circle implements Drawable {
  @override
  void draw() => print('Drawing circle');
}
```

## متوسط
```dart
base class Animal {
  void speak() {}
}
class Dog extends Animal {
  @override
  void speak() => print('Woof');
}

mixin class Timestamped {
  DateTime get createdAt => DateTime.now();
}
class Document with Timestamped {}
```

## سخت
```dart
sealed class Result<T> {}
final class Success<T> extends Result<T> { final T data; Success(this.data); }
final class Failure<T> extends Result<T> { final String error; Failure(this.error); }

String describe(Result r) => switch (r) {
  Success(data: var d) => 'Success: $d',
  Failure(error: var e) => 'Failed: $e',
};
```
