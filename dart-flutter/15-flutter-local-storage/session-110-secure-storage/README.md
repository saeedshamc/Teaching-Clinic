# جلسه ۱۱۰ — flutter_secure_storage: ذخیرهٔ امن Secrets

## اهداف یادگیری
- چرا نباید token/password را در shared_preferences ذخیره کرد
- `FlutterSecureStorage` و platform backing آن
- خواندن/نوشتن/حذف امن
- محدودیت‌ها (حجم، accessibility options)
- الگوی Auth Token Manager

## پیش‌نیازها
- جلسه ۱۰۶ (local storage)

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### مشکل
`shared_preferences` روی دیسک به صورت plain text ذخیره می‌کند — هر کسی که به دستگاه دسترسی داشته باشد می‌تواند بخواند. برای token، password، biometric data باید از secure storage استفاده کنید.

### flutter_secure_storage
از Keychain (iOS) و Keystore/EncryptedSharedPreferences (Android) استفاده می‌کند — رمزنگاری hardware-backed.

### راه‌اندازی
```dart
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

const storage = FlutterSecureStorage();
```

### CRUD
```dart
// Write
await storage.write(key: 'auth_token', value: 'eyJhbGci...');

// Read
final token = await storage.read(key: 'auth_token');

// Delete
await storage.delete(key: 'auth_token');

// Delete all
await storage.deleteAll();
```

### Android options
```dart
const storage = FlutterSecureStorage(
  aOptions: AndroidOptions(
    encryptedSharedPreferences: true, // از EncryptedSharedPreferences استفاده کن
  ),
);
```

### iOS options
```dart
const storage = FlutterSecureStorage(
  iOptions: IOSOptions(
    accessibility: KeychainAccessibility.first_unlock_this_device,
  ),
);
```

### محدودیت‌ها
- حجم کم (~ هر key/value تا چند KB)
- `read`/`write` async هستند (برخلاف shared_preferences که read sync است)
- روی web پشتیبانی محدودی دارد
- برای دادهٔ زیاد از Hive/Drift با encryption استفاده کنید

### الگوی TokenManager
```dart
class TokenManager {
  static const _storage = FlutterSecureStorage();
  static const _key = 'auth_token';

  static Future<void> save(String token) =>
      _storage.write(key: _key, value: token);

  static Future<String?> get() => _storage.read(key: _key);

  static Future<void> clear() => _storage.delete(key: _key);

  static Future<bool> isLoggedIn() async =>
      await get() != null;
}
```

## خطاهای رایج
- ذخیرهٔ دادهٔ زیاد در secure_storage → فقط secrets
- فرض کردن read synchronous → همیشه async
- فراموش کردن `WidgetsFlutterBinding.ensureInitialized()` در main قبل از استفاده
- ذخیرهٔ token در shared_preferences «برای راحتی» → امنیت را فدا نکنید

## کد این جلسه
`lib/main.dart` یک Login page می‌سازد که token را در secure_storage ذخیره می‌کند و در شروع اپ آن را بازیابی می‌کند.

## جمع‌بندی
- برای secrets → flutter_secure_storage
- برای settings → shared_preferences
- TokenManager الگوی تمیز برای auth token

**جلسه بعد:** جلسه ۱۱۱ — پروژهٔ ذخیره‌سازی (capstone).
