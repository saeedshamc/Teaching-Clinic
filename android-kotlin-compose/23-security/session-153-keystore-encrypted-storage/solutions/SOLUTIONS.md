# راه‌حل تمرین‌های جلسه ۱۵۳

## آسان

```kotlin
implementation(libs.androidx.security.crypto)
```

```kotlin
val masterKey = MasterKey.Builder(context)
    .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
    .build()
```

## متوسط

```kotlin
EncryptedSharedPreferences.create(
    context, "secure_prefs", masterKey,
    EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
    EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
)
```

## سخت

برای biometric: `setUserAuthenticationRequired(true)` در `KeyGenParameterSpec`.
