# جلسه ۲۴ — Extension Methods در Dart

## اهداف یادگیری
- `extension` برای افزودن متد به typeهای موجود
- extension روی class و روی primitive types
- static vs instance extension members

## پیش‌نیازها
- جلسهٔ ۲۳

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### extension پایه
```dart
extension StringExt on String {
  String get reversed => split('').reversed.join('');
  bool get isPalindrome => this == reversed;
  String capitalize() => this[0].toUpperCase() + substring(1);
}

void main() {
  print('hello'.reversed);       // olleh
  print('madam'.isPalindrome);  // true
}
```

### extension روی class
```dart
extension PersonExt on Person {
  String get fullName => '$first $last';
  bool get isAdult => age >= 18;
}
```

### static members در extension
```dart
extension MathExt on num {
  num squared() => this * this;
}
extension ListExt<T> on List<T> {
  T? get firstOrNull => isEmpty ? null : first;
}
```

## کد مهم

`src/main.dart` — StringExt + ListExt + custom class ext.

## خطاهای رایج
- extension روی typeای که قبلاً extension دارد → ambiguity
- `on` بدون type → باید type مشخص باشد
- extension members روی `dynamic` → unsafe

## جمع‌بندی
- `extension Name on Type` برای افزودن members
- getter/method/operator در extension
- generic extension برای List<T>
- extension برای utility بدون تغییر class اصلی

**جلسهٔ بعد:** کالکشن‌های پیشرفته.
