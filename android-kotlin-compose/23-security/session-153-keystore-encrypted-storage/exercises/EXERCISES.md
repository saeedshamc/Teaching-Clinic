# تمرین‌های جلسه ۱۵۳ — Keystore و Encrypted Storage

## آسان

1. **deps**: `androidx.security:security-crypto` را اضافه کنید.
2. **masterkey**: `MasterKey.Builder` با `AES256_GCM`.

## متوسط

3. **prefs**: `EncryptedSharedPreferences.create` برای ذخیرهٔ token.
4. **save**: `saveToken` و `getToken` برای مدیریت token.

## سخت

5. **biometric**: biometric-protected key برای دادهٔ حساس‌تر.
6. **migrate**: migration از SharedPreferences قدیمی به Encrypted.
