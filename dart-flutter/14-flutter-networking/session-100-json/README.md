# جلسه ۱۰۰ — JSON Serialization

## اهداف یادگیری
- الگوهای `fromJson`/`toJson` برای مدل‌های تو در تو
- مدیریت فیلدهای nullable، لیست‌ها و enumها
- مقادیر پیش‌فرض و دادهٔ ناموجود
- معرفی `json_serializable` برای codegen
- تمایز `jsonDecode`/`jsonEncode` با مدل‌های typed

## پیش‌نیازها
- جلسه ۹۶ (JSON basics)، جلسه‌های ۱۶–۲۴ (OOP)

## مدت زمان پیشنهادی
۵۵ دقیقه

## درس

### الگوی استاندارد مدل
```dart
class User {
  final int id;
  final String name;
  final String? avatarUrl; // nullable
  final List<String> tags;
  final Role role;         // enum

  const User({required this.id, required this.name,
      this.avatarUrl, required this.tags, required this.role});

  factory User.fromJson(Map<String, dynamic> json) => User(
    id: json['id'] as int,
    name: json['name'] as String,
    avatarUrl: json['avatarUrl'] as String?,
    tags: (json['tags'] as List? ?? []).cast<String>(),
    role: Role.values.byName(json['role'] as String? ?? 'user'),
  );

  Map<String, dynamic> toJson() => {
    'id': id,
    'name': name,
    'avatarUrl': avatarUrl,
    'tags': tags,
    'role': role.name,
  };
}
```

### نقاط مهم
- **Cast ایمن:** `json['tags'] as List? ?? []` — اگر فیلد نباشد کرش نکند
- **Enum:** `Role.values.byName(...)` با fallback امن؛ `role.name` برای serialize
- **num → double:** قیمت‌ها ممکن است `int` یا `double` باشند → `(json['price'] as num).toDouble()`
- **nested object:** `Address.fromJson(json['address'] as Map<String, dynamic>)`
- **nested list of objects:** `(json['orders'] as List).map((e) => Order.fromJson(e)).toList()`

### فیلدهای گمشده و پیش‌فرض
```dart
final city = json['city'] as String? ?? 'Unknown';
final page = json['page'] as int? ?? 1;
```

### json_serializable (codegen)
برای مدل‌های بزرگ، annotation می‌نویسید و کد را generate می‌کنید:
```dart
import 'package:json_annotation/json_annotation.dart';

part 'user.g.dart';

@JsonSerializable()
class User {
  final int id;
  final String name;
  User({required this.id, required this.name});

  factory User.fromJson(Map<String, dynamic> json) => _$UserFromJson(json);
  Map<String, dynamic> toJson() => _$UserToJson(this);
}
```
سپس `dart run build_runner build`. در این دوره تا جایی که لازم نیست، الگوی دستی را تمرین می‌کنیم چون کنترل کامل می‌دهد.

## خطاهای رایج
- `json['list'] as List<String>` مستقیم → در runtime کرش می‌کند چون `List<dynamic>` است؛ از `.cast<String>()` استفاده کنید
- فراموش کردن `as Map<String, dynamic>` روی nested objects
- `json['price'] as double` وقتی سرور int فرستاده → کرش؛ `(as num).toDouble()`
- enum با `as Role` → کرش؛ `Role.values.byName` با fallback
- `toJson` که فیلد `avatarUrl` را بدون null check می‌فرستد → JSON با null معتبر است ولی بعضی APIها نمی‌پذیرند؛ گاهی باید omit کنید

## کد این جلسه
`lib/main.dart` مدل‌های `Address`، `Order`، `User` با همهٔ حالت‌های بالا را نشان می‌دهد و یک JSON پیچیده را parse می‌کند.

## جمع‌بندی
- `fromJson` = factory که Map را به مدل تبدیل می‌کند؛ `toJson` = برعکس
- همیشه castهای ایمن و fallback بنویسید
- برای مدل‌های زیاد، `json_serializable` زمان‌بر است ولی در پروژه‌های بزرگ ارزش دارد

**جلسه بعد:** جلسه ۱۰۱ — ساخت API Client تمیز.
