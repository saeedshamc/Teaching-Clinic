# پاسخ تمرین‌های جلسه ۴۷

## آسان
```dart
sealed class Result<T> {}
final class Success<T> extends Result<T> { final T data; Success(this.data); }
final class Failure<T> extends Result<T> { final String error; Failure(this.error); }

extension type UserId(int value) {
  UserId(this.value) {
    if (value <= 0) throw ArgumentError('ID must be positive');
  }
}
```

## متوسط
```dart
sealed class Event {}
final class Created extends Event { final String name; Created(this.name); }
final class Updated extends Event { final String field; Updated(this.field); }

typedef ApiResponse<T> = ({T? data, int status, String? error});
```

## سخت
```dart
class CommandProcessor {
  Future<Result<T>> execute<T>(Command<T> cmd) async {
    try {
      var result = await cmd.execute();
      return Result.success(result);
    } catch (e) {
      return Result.failure(e.toString());
    }
  }
}

class EventSourced {
  final _events = <Event>[];
  void apply(Event e) => _events.add(e);
  State get state => _events.fold(State(), (s, e) => s.apply(e));
}
```
