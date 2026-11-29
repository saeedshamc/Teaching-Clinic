# پاسخ تمرین‌های جلسه ۴۱

## آسان
```dart
sealed class Shape {}
class Circle extends Shape { final double r; Circle(this.r); }
class Square extends Shape { final double s; Square(this.s); }

double area(Shape s) => switch (s) {
  Circle(radius: var r) => 3.14 * r * r,
  Square(side: var s) => s * s,
};
```

## متوسط
```dart
sealed class AsyncState<T> {}
class Loading<T> extends AsyncState<T> {}
class Success<T> extends AsyncState<T> { final T data; Success(this.data); }
class Error<T> extends AsyncState<T> { final String msg; Error(this.msg); }

String describe(AsyncState s) => switch (s) {
  Loading() => 'Loading',
  Success(data: var d) => 'Got: $d',
  Error(message: var m) => 'Failed: $m',
};
```

## سخت
```dart
sealed class Expr {}
class Num extends Expr { final double v; Num(this.v); }
class Add extends Expr { final Expr l, r; Add(this.l, this.r); }

double eval(Expr e) => switch (e) {
  Num(value: var v) => v,
  Add(left: var l, right: var r) => eval(l) + eval(r),
};
```
