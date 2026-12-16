# جلسه ۱۵۳ — Keystore و Encrypted Storage

## اهداف یادگیری

- Android Keystore برای key storage.
- `MasterKey` برای encrypted preferences.
- `EncryptedSharedPreferences` برای token ذخیره.
- `AES256_GCM` و `AES256_SIV`.
- تفاوت با SharedPreferences/DataStore.

## پیش‌نیازها

- آشنایی با SharedPreferences.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Encrypted؟

`SharedPreferences` و `DataStore` داده را plain text ذخیره می‌کنند — root یا backup می‌تواند بخواند. `EncryptedSharedPreferences` کلید و مقدار را رمزنگاری می‌کند.

---

## بخش ۲ — Dependencies

```kotlin
implementation(libs.androidx.security.crypto)
```

---

## بخش ۳ — MasterKey

```kotlin
val masterKey = MasterKey.Builder(context)
    .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
    .build()
```

`MasterKey` در Android Keystore ذخیره می‌شود — خارج از sandbox اپ قابل دسترسی نیست.

---

## بخش ۴ — EncryptedSharedPreferences

```kotlin
val prefs = EncryptedSharedPreferences.create(
    context,
    "secure_prefs",
    masterKey,
    EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,   // keys
    EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM  // values
)

prefs.edit().putString("auth_token", token).apply()
val token = prefs.getString("auth_token", null)
```

---

## بخش ۵ — DataStore جایگزین؟

`EncryptedSharedPreferences` برای دادهٔ کوچک (token، settings) خوب است. برای دادهٔ بزرگ یا relational، `Room` + `SQLCipher` یا `DataStore` + encryption لازم است.

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| `SharedPreferences` برای token | `EncryptedSharedPreferences` استفاده کنید |
| `MasterKey` در هر call | یک‌بار بسازید و نگه دارید |
| `commit()` به‌جای `apply()` | `apply()` async است |
| token در log | هرگز token را log نکنید |
| encryption برای همه چیز | فقط دادهٔ حساس |

---

## جمع‌بندی

در این جلسه Keystore و EncryptedSharedPreferences را یاد گرفتید.

**جلسهٔ بعد:** `23-security/session-154-network-security-config/` — Network Security Config
