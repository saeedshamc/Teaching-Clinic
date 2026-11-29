# جلسه ۲۲ — Mixin در Dart

## اهداف یادگیری
- `mixin` را تعریف و استفاده کنید
- `with` برای mixin composition
- `on` برای mixin constraints را بشناسید

## پیش‌نیازها
- جلسهٔ ۲۱

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### mixin پایه
```dart
mixin Logger {
  void log(String msg) => print('[LOG] $msg');
}

class User with Logger {
  void save() {
    log('User saved');
  }
}
```

### چند mixin
```dart
mixin Swimmer { void swim() => print('swimming'); }
mixin Flyer { void fly() => print('flying'); }

class Duck with Swimmer, Flyer { }
```

### on constraint
```dart
mixin Validatable on Animal {
  void validate() { ... }   // فقط روی Animal یا subtype
}
```

### mixin vs extends
- `with` mixin → code reuse بدون inheritance hierarchy
- mixin می‌تواند state و behavior داشته باشد
- ترتیب mixin مهم است (last wins)

## کد مهم

`src/main.dart` — Logger/Swimmer/Flyer + Duck/Robot.

## خطاهای رایج
- `with` روی کلاس بدون mixin → error
- `on` constraint رعایت نشود → compile error
- ترتیب mixin → متد آخرین mixin override می‌شود

## جمع‌بندی
- `mixin` برای reusable functionality
- `with` برای ترکیب
- `on` برای constraint
- ترتیب mixin مهم است

**جلسهٔ بعد:** Enum پیشرفته.
