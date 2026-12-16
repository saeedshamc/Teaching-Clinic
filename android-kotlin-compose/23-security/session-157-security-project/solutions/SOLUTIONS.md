# راه‌حل تمرین‌های جلسه ۱۵۷

## آسان

```kotlin
val masterKey = MasterKey.Builder(context)
    .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
    .build()

EncryptedSharedPreferences.create(context, "secure_store", masterKey,
    EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
    EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM)
```

## متوسط

```kotlin
if (!isValidEmail(email)) status = "Invalid email"
else { SecureStore.save(context, email, token); status = "Saved" }
```

## سخت

برای biometric-protected key:

```kotlin
KeyGenParameterSpec.Builder("key", PURPOSE_ENCRYPT or PURPOSE_DECRYPT)
    .setUserAuthenticationRequired(true)
    .build()
```
