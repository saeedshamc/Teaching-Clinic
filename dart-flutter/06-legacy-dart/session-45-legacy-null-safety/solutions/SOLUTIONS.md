# پاسخ تمرین‌های جلسه ۴۵

## آسان
```dart
class User {
  final String? name;
  User(this.name);
}

String getName(String? name) => name ?? 'Unknown';
```

## متوسط
```dart
void printUser(User? user) {
  if (user != null) {
    print(user.name); // type promoted
  }
}

var x = maybeNull();
print(x?.length); // null-aware
x ??= 'default'; // null-aware assignment
```

## سخت
```dart
// Migration
class OldClass {
  String _field; // قدیمی — می‌توانست null باشد
  OldClass(this._field);
}

// جدید
class NewClass {
  final String? _field;
  NewClass(this._field);
  String get field => _field ?? 'default';
}

class Lazy {
  late final String data = _load();
  String _load() => 'loaded';
}
```
