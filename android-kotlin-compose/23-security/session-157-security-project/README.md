# جلسه ۱۵۷ — پروژه امنیت

پروژهٔ نهایی ماژول امنیت — ترکیب همهٔ مفاهیم در یک اپ.

## اهداف یادگیری

- `EncryptedSharedPreferences` برای credentials.
- Input validation برای email.
- `NetworkSecurityConfig` برای cleartext control.
- UI state management برای secure flow.
- (اختیاری) Biometric-protected key.

## پیش‌نیازها

- جلسات ۱۵۳ تا ۱۵۶ کامل شده باشند.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — SecureStore

```kotlin
object SecureStore {
    private fun prefs(context: Context): SharedPreferences {
        val masterKey = MasterKey.Builder(context)
            .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
            .build()
        return EncryptedSharedPreferences.create(
            context, "secure_store", masterKey,
            EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
            EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
        )
    }

    fun save(context: Context, email: String, token: String)
    fun email(context: Context): String?
    fun token(context: Context): String?
    fun clear(context: Context)
}
```

> `EncryptedSharedPreferences.create` یک `SharedPreferences` برمی‌گرداند — نه `EncryptedSharedPreferences`.

---

## بخش ۲ — Validation

```kotlin
fun isValidEmail(email: String) =
    Patterns.EMAIL_ADDRESS.matcher(email).matches()
```

`isError` روی `OutlinedTextField` برای visual feedback.

---

## بخش ۳ — Network Security Config

`res/xml/network_security_config.xml` را از جلسهٔ ۱۵۴ کپی کنید و در Manifest ارجاع دهید.

---

## بخش ۴ — UI Flow

```kotlin
Button(
    onClick = {
        if (!isValidEmail(email)) {
            status = "Invalid email"
        } else {
            SecureStore.save(context, email, token)
            status = "Saved securely"
        }
    },
    enabled = isValidEmail(email) && token.isNotBlank()
) { Text("Save") }
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| `EncryptedSharedPreferences` return type | `SharedPreferences` برمی‌گرداند |
| بدون validation | `isValidEmail` قبل از save |
| token در log | هرگز log نکنید |
| بدون network security config | `android:networkSecurityConfig` |
| `commit()` | `apply()` async است |

---

## جمع‌بندی

این پروژه همهٔ مفاهیم امنیت را در یک اپ کامل ترکیب می‌کند — پایان ماژول امنیت.

**فاز بعدی:** `24-gradle-and-build-systems/` — Gradle Kotlin DSL، Version Catalog، KSP، Flavors.
