# پاسخ تمرین‌های جلسه ۴۳

## آسان
```dart
extension type UserId(int value) {}
extension type Money(int cents) {
  static Money fromDollars(double d) => Money((d * 100).round());
}
```

## متوسط
```dart
extension type Money(int cents) {
  Money operator +(Money o) => Money(cents + o.cents);
  bool operator <(Money o) => cents < o.cents;
}

extension type Distance(double meters) {
  static Distance fromKm(double km) => Distance(km * 1000);
  double get km => meters / 1000;
}
```

## سخت
```dart
extension type Percentage(int value) {
  Percentage(this.value) {
    if (value < 0 || value > 100) throw ArgumentError('0-100');
  }
}

extension type Email(String value) {
  Email(this.value) {
    if (!value.contains('@')) throw ArgumentError('Invalid email');
  }
}
```
