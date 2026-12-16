# تمرین‌های جلسه ۱۵۰ — R8 و ProGuard

## آسان

1. **enable**: `isMinifyEnabled = true` برای release build.
2. **rules**: `proguard-rules.pro` را برای modelها تنظیم کنید.

## متوسط

3. **build**: `./gradlew assembleRelease` را اجرا کنید.
4. **mapping**: `mapping.txt` را برای deobfuscation ذخیره کنید.

## سخت

5. **keep**: keep rules برای serialization و reflection.
6. **verify**: اپ release را روی دستگاه تست کنید.
