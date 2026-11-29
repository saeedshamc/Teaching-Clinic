# پاسخ تمرین‌های جلسه ۱۰۶

## آسان

### ۱. username
```dart
String get username => prefs.getString('username') ?? '';
Future<void> setUsername(String v) => prefs.setString('username', v);
```

### ۲. لیست keyها
```dart
final keys = prefs.getKeys().toList()..sort();
// در UI: keys.map((k) => Text('$k = ${prefs.get(k)}')).toList()
```

## متوسط

### ۳. UserProfile JSON
```dart
class UserProfile {
  final String name;
  final String email;
  final String? avatar;
  // constructor, fromJson, toJson
}

// ذخیره
await prefs.setString('profile', jsonEncode(profile.toJson()));
// خواندن
final raw = prefs.getString('profile');
final profile = raw != null ? UserProfile.fromJson(jsonDecode(raw)) : null;
```

### ۴. Stream-based settings
```dart
class SettingsRepository {
  final SharedPreferences prefs;
  final _controller = StreamController<String>.broadcast();
  Stream<String> get changes => _controller.stream;

  Future<void> setDarkMode(bool v) async {
    await prefs.setBool('darkMode', v);
    _controller.add('darkMode');
  }
  // ...
}
```
در UI با `StreamBuilder` یا `stream.listen` گوش دهید.

## سخت

### ۵. Migration
```dart
Future<void> migrateIfNeeded() async {
  final version = prefs.getInt('schemaVersion') ?? 0;
  if (version < 2) {
    // مثال: 'user_email' قدیمی → 'profile' JSON جدید
    final oldEmail = prefs.getString('user_email');
    if (oldEmail != null) {
      final profile = {'name': '', 'email': oldEmail};
      await prefs.setString('profile', jsonEncode(profile));
      await prefs.remove('user_email');
    }
    await prefs.setInt('schemaVersion', 2);
  }
}
```
این را یک بار در `initState` یا `main` صدا بزنید.

### ۶. SharedPreferencesAsync
API جدیدتر `shared_preferences` که کاملاً async است و برای web/desktop بهتر کار می‌کند. Migration: `SharedPreferences.getInstance()` قدیمی هنوز کار می‌کند ولی برای پروژه‌های جدید `SharedPreferencesAsync` را ترجیح دهید — مستندات رسمی را چک کنید.
