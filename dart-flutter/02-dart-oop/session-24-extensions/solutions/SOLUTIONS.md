# پاسخ تمرین‌های جلسه ۲۴

## آسان
```dart
extension IntExt on int {
  bool get isEven => this % 2 == 0;
  bool get isOdd => this % 2 != 0;
}
extension StringExt on String {
  String get titleCase =>
      split(' ').map((w) => w.isEmpty ? w : w[0].toUpperCase() + w.substring(1)).join(' ');
}
```

## متوسط
```dart
extension ListExt<T> on List<T> {
  T? safeGet(int index) =>
      (index >= 0 && index < length) ? this[index] : null;
}
extension MapExt<K,V> on Map<K,V> {
  V getOrDefault(K key, V defaultValue) => this[key] ?? defaultValue;
}
```

## سخت
```dart
class Money {
  double amount;
  Money(this.amount);
}
extension MoneyExt on Money {
  Money operator +(Money other) => Money(amount + other.amount);
  Money operator -(Money other) => Money(amount - other.amount);
}

extension IterableNumExt on Iterable<num> {
  num get sum => fold(0, (a, b) => a + b);
  double get average => isEmpty ? 0 : sum / length;
}
```
