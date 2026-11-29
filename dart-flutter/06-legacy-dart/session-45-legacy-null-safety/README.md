# جلسه ۴۵ — Legacy Dart: مهاجرت به Null Safety

## اهداف یادگیری
- Null safety در Dart 2.12+ چیست
- تفاوت `?` و `!` و `late`
- مهاجرت کد قدیمی Dart 2 به null safety
- الگوهای رایج migration

## پیش‌نیازها
- فازهای ۱ و ۲

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Null Safety چیست؟
قبل از Dart 2.12، هر متغیری می‌توانست `null` باشد — runtime errors شایع بود. Null safety این را در compile-time حل کرد.

### قبل و بعد
```dart
// Dart 2 (بدون null safety)
String name; // می‌تواند null باشد — compiler نمی‌داند
print(name.length); // runtime error اگر null باشد

// Dart 2.12+ (null safety)
String name; // باید مقداردهی شود یا nullable باشد
String? name; // nullable — باید null check شود
```

### Migration patterns
```dart
// قدیمی
String? getName() => _name;

// جدید — با null check
String getName() => _name ?? 'Unknown';

// قدیمی
if (user != null) {
  print(user.name); // user هنوز nullable است
}

// جدید — type promotion
if (user != null) {
  print(user.name); // user اینجا non-nullable است
}
```

### Migration guide
```bash
# اجرای migration tool
dart migrate --apply-changes
```

### Common migration issues
- `dynamic` → باید explicit type یا `Object?`
- `Function` → `Function?` یا specific type
- Collections: `List` → `List<dynamic>?` یا `List<T>?`

## کد مهم

`src/main.dart` — کد قدیمی و migration آن.

## خطاهای رایج
- `!` (bang operator) زیاد → runtime crashes
- `late` برای fields که واقعاً nullable هستند
- فراموش کردن null check در collections

## جمع‌بندی
- Null safety در Dart 2.12+ اجباری است
- `?` برای nullable، `!` برای force unwrap
- Migration tool برای automatic fixes
- Type promotion برای clean null checks

**جلسهٔ بعد:** `dart:html` به `package:web`.
