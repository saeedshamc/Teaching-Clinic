# جلسه ۴۳ — Extension Types در Dart 3

## اهداف یادگیری
- `extension type` چیست و چه مشکلی حل می‌کند
- Primary constructor و representation
- Static members و operators
- تفاوت با `extension` methods

## پیش‌نیازها
- جلسهٔ ۲۴ (Extension methods)
- جلسهٔ ۴۲ (Class modifiers)

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### مشکل: type safety
```dart
// UserId فقط یک int است — هیچ تمایزی با سایر intها ندارد
void deleteUser(int userId) {}
deleteUser(42); // آیا 42 واقعاً userId است؟ compiler نمی‌داند
```

### Extension type
```dart
extension type UserId(int value) {}

void deleteUser(UserId userId) {}
deleteUser(UserId(42)); // type-safe!
// deleteUser(42);      // ERROR — int is not UserId
```

### Representation
```dart
extension type SafeInt(int value) {
  // Primary constructor — value is the representation
  SafeInt checked() => SafeInt(value >= 0 ? value : throw ArgumentError('negative'));
}
```

### Static members
```dart
extension type Money(int cents) {
  static Money fromDollars(double dollars) => Money((dollars * 100).round());

  double toDollars() => cents / 100;
}

var m = Money.fromDollars(9.99);
print(m.toDollars()); // 9.99
```

### Operators
```dart
extension type Celsius(double degrees) {
  Celsius operator +(Celsius other) => Celsius(degrees + other.degrees);
  bool operator <(Celsius other) => degrees < other.degrees;
}
```

### Difference از extension methods
- `extension` — متد به type موجود اضافه می‌کند، type همان می‌ماند
- `extension type` — type جدید zero-cost wrapper می‌سازد

## کد مهم

`src/main.dart` — UserId, Money, Temperature با operators.

## خطاهای رایج
- فراموش کردن primary constructor
- `extension type` نمی‌تواند fields غیر از representation داشته باشد
- Type promotion روی extension type کار نمی‌کند مثل class

## جمع‌بندی
- `extension type` برای zero-cost type safety
- Perfect برای IDs، units (Money, Distance, Temperature)
- Operators و static members پشتیبانی می‌شوند
- جایگزین سبک برای wrapper classes

**جلسهٔ بعد:** Misc Modern Dart.
