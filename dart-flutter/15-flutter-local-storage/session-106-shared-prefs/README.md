# جلسه ۱۰۶ — shared_preferences: ذخیره‌سازی Key-Value

## اهداف یادگیری
- چه داده‌هایی برای shared_preferences مناسب‌اند
- خواندن و نوشتن primitive types و JSON
- `SharedPreferences.getInstance()` و lifecycle
- ست کردن مقادیر async و `await`
- الگوی Repository برای تنظیمات اپ

## پیش‌نیازها
- جلسه ۹۶ (JSON)، آشنایی با async

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### shared_preferences چیست؟
یک KV store ساده روی دیسک: `String → String/int/bool/double/List<String>`. مناسب برای:
- تنظیمات کاربر (theme, language, notifications)
- توکن‌ها و فلگ‌ها (هرچند برای secret بهتر است secure_storage — جلسه ۱۱۰)
- کش‌های کوچک JSON

نامناسب برای: دادهٔ relational، لیست‌های بزرگ، دادهٔ حساس.

### استفادهٔ پایه
```dart
import 'package:shared_preferences/shared_preferences.dart';

final prefs = await SharedPreferences.getInstance();

// نوشتن
await prefs.setString('username', 'ali');
await prefs.setInt('loginCount', 5);
await prefs.setBool('darkMode', true);
await prefs.setDouble('fontSize', 14.0);
await prefs.setStringList('tags', ['a', 'b']);

// خواندن
final name = prefs.getString('username');
final count = prefs.getInt('loginCount') ?? 0;
final dark = prefs.getBool('darkMode') ?? false;
```

### ذخیرهٔ JSON
برای مدل‌ها، JSON encode/decode کنید:
```dart
final userJson = jsonEncode(user.toJson());
await prefs.setString('user', userJson);

final raw = prefs.getString('user');
if (raw != null) {
  final user = User.fromJson(jsonDecode(raw));
}
```

### نکتهٔ مهم: async بودن
`SharedPreferences.getInstance()` یک `Future` است — یک بار بگیرید و نگه دارید (در main یا DI). متدهای `getX` synchronous هستند ولی `setX`ها `Future<bool>` برمی‌گردانند.

### الگوی SettingsRepository
```dart
class SettingsRepository {
  final SharedPreferences _prefs;
  SettingsRepository(this._prefs);

  bool get darkMode => _prefs.getBool('darkMode') ?? false;
  Future<void> setDarkMode(bool v) => _prefs.setBool('darkMode', v);

  String get locale => _prefs.getString('locale') ?? 'fa';
  Future<void> setLocale(String v) => _prefs.setString('locale', v);

  int get fontSize => _prefs.getInt('fontSize') ?? 14;
  Future<void> setFontSize(int v) => _prefs.setInt('fontSize', v);
}
```
این لایه را در UI inject کنید — UI نباید مستقیم با prefs کار کند.

## خطاهای رایج
- صدا زدن `SharedPreferences.getInstance()` در هر build → یک بار در init
- فراموش کردن `await` روی `setX` → در بعضی پلتفرم‌ها مقدار ذخیره نمی‌شود
- ذخیرهٔ object بدون jsonEncode → فقط primitive پشتیبانی می‌شود
- فرض کردن داده بین اپ‌ها share می‌شود — shared_preferences فقط برای همان اپ است

## کد این جلسه
`lib/main.dart` یک Settings page با theme toggle، font size و language selector می‌سازد که همه را در prefs ذخیره می‌کند.

## جمع‌بندی
- برای تنظیمات و فلگ‌های کوچک → shared_preferences
- یک instance بگیرید و در Repository نگه دارید
- برای دادهٔ پیچیده JSON encode کنید
- برای دادهٔ حساس → secure_storage (جلسه ۱۱۰)

**جلسه بعد:** جلسه ۱۰۷ — sqflite برای دادهٔ relational.
