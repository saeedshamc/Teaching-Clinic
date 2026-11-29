# جلسه ۱۰۹ — Hive: ذخیره‌سازی NoSQL سریع

## اهداف یادگیری
- Hive چیست و چه زمانی بهتر از sqflite/Drift است
- باز کردن box و CRUD روی آن
- ذخیرهٔ objectهای Dart (TypeAdapter)
- Stream-based watch روی box
- Encryption برای دادهٔ حساس
- مقایسه با sqflite و Drift

## پیش‌نیازها
- جلسه‌های ۱۰۶–۱۰۸ (local storage)

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Hive چیست؟
یک دیتابیس NoSQL سبک و سریع روی دیسک — key-value ولی با پشتیبانی object. مناسب برای:
- cache داده‌های API
- settings پیچیده
- داده‌هایی که relational نیستند

برخلاف sqflite نیازی به SQL ندارد و برخلاف shared_preferences object پشتیبانی می‌کند.

### راه‌اندازی
```dart
import 'package:hive_flutter/hive_flutter.dart';

await Hive.initFlutter(); // در main قبل از runApp
final box = await Hive.openBox('settings');
```

### CRUD پایه روی Box
```dart
final box = Hive.box('settings');

// Write
await box.put('theme', 'dark');
await box.put('fontSize', 16);

// Read
final theme = box.get('theme');
final fontSize = box.get('fontSize', defaultValue: 14);

// Delete
await box.delete('theme');

// Clear all
await box.clear();
```

### ذخیرهٔ Object — TypeAdapter
برای objectهای Dart باید `TypeAdapter` بنویسید:

```dart
class User {
  final String name;
  final int age;
  User(this.name, this.age);
}

class UserAdapter extends TypeAdapter<User> {
  @override
  final int typeId = 0; // unique per type

  @override
  User read(BinaryReader reader) {
    final name = reader.readString();
    final age = reader.readInt();
    return User(name, age);
  }

  @override
  void write(BinaryWriter writer, User obj) {
    writer.writeString(obj.name);
    writer.writeInt(obj.age);
  }
}

// ثبت
Hive.registerAdapter(UserAdapter());
```

### Stream — watch روی box
```dart
box.watch().listen((event) {
  print('Box changed: ${event.key}');
});

// یا برای کلید خاص
box.watch(key: 'theme').listen((event) { ... });
```

### Encryption
```dart
final key = Hive.generateSecureKey();
final box = await Hive.openBox('secrets',
    encryptionCipher: HiveAesCipher(key));
```

## خطاهای رایج
- فراموش کردن `Hive.initFlutter()` قبل از `openBox`
- `typeId` تکراری بین adapterها → crash
- تغییر ساختار class بدون migration → دادهٔ قدیمی خوانده نمی‌شود
- فرض کردن Hive relation دارد — ندارد؛ برای relational از Drift استفاده کنید

## کد این جلسه
`lib/main.dart` یک Note app با Hive می‌سازد: CRUD + watch + persistence.

## جمع‌بندی
- Hive برای NoSQL سریع روی دیسک
- Box = table/collection
- TypeAdapter برای objectها
- watch() برای reactive updates
- Encryption برای دادهٔ حساس

**جلسه بعد:** جلسه ۱۱۰ — flutter_secure_storage برای secrets.
