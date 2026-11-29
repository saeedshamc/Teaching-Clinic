# جلسه ۲۶ — Generics در Dart

## اهداف یادگیری
- `class Box<T>` برای generic class
- generic functions و methods
- bounds و constraints (`T extends`)
- covariance و invariance را بشناسید

## پیش‌نیازها
- جلسهٔ ۲۵

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### generic class
```dart
class Box<T> {
  T value;
  Box(this.value);
  T get() => value;
  void set(T v) => value = v;
}

var intBox = Box<int>(42);
var strBox = Box<String>('hello');
```

### generic function
```dart
T first<T>(List<T> list) => list.first;
T identity<T>(T value) => value;
```

### bounds
```dart
T max<T extends num>(T a, T b) => a > b ? a : b;
```

### generic collections
```dart
List<T>, Set<T>, Map<K,V>
```

## کد مهم

`src/main.dart` — Box<T> + generic functions + bounded generics.

## خطاها
- `Box` بدون type → dynamic (unsafe)
- `T extends` نقض شود → compile error
- generic invariance: `List<int>` ≠ `List<num>` — باید `List<num>` صریح

## جمع‌بندی
- `<T>` برای generic type
- `T extends` برای constraints
- generic functions و classes
- type safety با generics

**جلسهٔ بعد:** Iterable و Iterator.
