# پروژه جلسه ۱۱۰ — Secure Auth Flow

## صورت پروژه
یک اپ auth ساده بسازید که:
1. `TokenManager` با `flutter_secure_storage` داشته باشد
2. Login page با username/password
3. بعد از login، token + username + expiry (24h) ذخیره شود
4. در شروع اپ، session بازیابی شود و مستقیم به Home برود
5. دکمهٔ logout که همه را پاک کند
6. اگر token منقضی شده بود، به Login برگردد

## راهنمای پیاده‌سازی
- `TokenManager` را در `lib/auth/token_manager.dart` بسازید
- `isLoggedIn()` را async کنید و expiry را چک کنید
- UI را با دو state (login/home) مدیریت کنید
- `WidgetsFlutterBinding.ensureInitialized()` در main
