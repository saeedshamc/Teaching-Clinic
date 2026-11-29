# پاسخ تمرین‌های جلسه ۱۰۰

## آسان

### ۱. مدل Product
```dart
enum Category { electronics, clothing, food }

class Product {
  final int id;
  final String name;
  final double price;
  final List<String> tags;
  final Category category;
  // constructor + fromJson/toJson مشابه User
}
```
نکته: برای `price` از `(json['price'] as num).toDouble()` و برای `category` از `Category.values.asNameMap()[json['category']] ?? Category.food` استفاده کنید.

### ۲. toJson بدون فیلد null
```dart
Map<String, dynamic> toJson() => {
  'id': id,
  'name': name,
  if (avatarUrl != null) 'avatarUrl': avatarUrl, // if collection element
  'tags': tags,
  'role': role.name,
};
```

## متوسط

### ۳. مدل Team تو در تو
```dart
class Team {
  final int id;
  final String name;
  final List<User> members;
  factory Team.fromJson(Map<String, dynamic> j) => Team(
    id: j['id'] as int,
    name: j['name'] as String,
    members: (j['members'] as List? ?? [])
        .map((e) => User.fromJson(e as Map<String, dynamic>))
        .toList(),
  );
  Map<String, dynamic> toJson() => {
    'id': id,
    'name': name,
    'members': members.map((m) => m.toJson()).toList(),
  };
}
```

### ۴. parseUserSafe
```dart
User parseUserSafe(Map<String, dynamic> json) {
  for (final key in ['id', 'name', 'address', 'orders', 'role']) {
    if (!json.containsKey(key)) {
      throw FormatException('Missing required field: $key');
    }
  }
  return User.fromJson(json);
}
```

## سخت

### ۵. PagedResult جنریک
```dart
class PagedResult<T> {
  final List<T> data;
  final int page;
  final int totalPages;
  const PagedResult({required this.data, required this.page, required this.totalPages});

  factory PagedResult.fromJson(
      Map<String, dynamic> j, T Function(Map<String, dynamic>) decode) =>
      PagedResult(
        data: (j['data'] as List)
            .map((e) => decode(e as Map<String, dynamic>))
            .toList(),
        page: j['page'] as int? ?? 1,
        totalPages: j['totalPages'] as int? ?? 1,
      );
}
```
استفاده: `PagedResult<User>.fromJson(json, User.fromJson)`

### ۶. json_serializable
```yaml
dependencies:
  json_annotation: ^4.9.0
dev_dependencies:
  json_serializable: ^6.8.0
  build_runner: ^2.4.0
```
سپس `part 'user.g.dart';` + annotation + `dart run build_runner build`. مزیت: کد کمتر و بدون خطای دستی؛ عیب: نیاز به codegen و build step.
