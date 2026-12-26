# تمرین‌ها — جلسهٔ ۱۵۰

## آسان
1. `PasswordHasher` را برای `hash_with_pepper` (server-side secret) هم اضافه کنید.
2. `WeakHashDetector` را برای `scan_requirements` (check dependency versions) هم پیاده کنید.

## متوسط
3. `HashMigrator` برای transparent rehash on login بنویسید.
4. `PasswordBreachCheck` برای HaveIBeenPwned k-anonymity API اضافه کنید.

## سخت
5. `HashBenchmark` برای compare KDF performance روی hardware بنویسید.
6. `CredentialStuffingDetector` برای detect password reuse attacks اضافه کنید.
