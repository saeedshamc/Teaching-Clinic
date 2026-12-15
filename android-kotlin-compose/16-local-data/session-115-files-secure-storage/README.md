# جلسه ۱۱۵ — فایل و Secure Storage

## اهداف یادگیری

- Internal storage با `context.filesDir`.
- Cache storage با `context.cacheDir`.
- File read/write/delete/list operations.
- External storage و permissions.
- Secure storage concepts — Keystore، EncryptedSharedPreferences، Tink.
- چه زمانی از کدام storage استفاده کنیم.

## پیش‌نیازها

- جلسهٔ ۱۱۴ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Internal Storage

```kotlin
class AppFileManager(private val context: Context) {
    private val filesDir = context.filesDir

    fun saveTextFile(fileName: String, content: String): Boolean {
        return try {
            File(filesDir, fileName).writeText(content)
            true
        } catch (e: IOException) {
            false
        }
    }

    fun readTextFile(fileName: String): String? {
        return try {
            val file = File(filesDir, fileName)
            if (file.exists()) file.readText() else null
        } catch (e: IOException) {
            null
        }
    }

    fun deleteFile(fileName: String): Boolean {
        return File(filesDir, fileName).delete()
    }

    fun listFiles(): Array<String> {
        return filesDir.list() ?: emptyArray()
    }
}
```

---

## بخش ۲ — Cache Storage

```kotlin
private val cacheDir = context.cacheDir

fun saveCacheFile(fileName: String, content: String): Boolean {
    return try {
        File(cacheDir, fileName).writeText(content)
        true
    } catch (e: IOException) {
        false
    }
}

fun clearCache() {
    cacheDir.listFiles()?.forEach { it.delete() }
}
```

| Storage | | Persistence |
|---|---|---|
| `filesDir` | App files | Until uninstall |
| `cacheDir` | Temporary files | System can clear |
| `getExternalFilesDir` | External app files | Until uninstall |
| `getExternalCacheDir` | External cache | System can clear |

---

## بخش ۳ — Secure Storage

### Android Keystore

```kotlin
val keyStore = KeyStore.getInstance("AndroidKeyStore")
keyStore.load(null)

val keyGenerator = KeyGenerator.getInstance("AES", "AndroidKeyStore")
keyGenerator.init(
    KeyGenParameterSpec.Builder("my_key", PURPOSE_ENCRYPT or PURPOSE_DECRYPT)
        .setBlockModes(BLOCK_MODE_GCM)
        .setEncryptionPaddings(ENCRYPTION_PADDING_NONE)
        .build()
)
keyGenerator.generateKey()
```

### EncryptedSharedPreferences (Deprecated)

```kotlin
// Deprecated — use Tink or DataStore with encryption
val masterKey = MasterKey.Builder(context)
    .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
    .build()

val sharedPreferences = EncryptedSharedPreferences.create(
    context,
    "secure_prefs",
    masterKey,
    EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
    EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
)
```

### Tink (Recommended)

```kotlin
// Add dependency: com.google.crypto.tink:tink-android:1.9.0
val keysetHandle = AndroidKeysetManager.Builder()
    .withSharedPref(context, "tink_keyset", "keyset_name")
    .withKeyTemplate(AesGcmKeyManager.aes256GcmTemplate())
    .build()
    .keysetHandle

val aead = keysetHandle.getPrimitive(RegistryConfiguration.get(), Aead::class.java)
```

---

## بخش ۴ — چه زمانی از کدام؟

| داده | Storage |
|---|---|
| User preferences | DataStore |
| Structured data | Room |
| Files (images, docs) | `filesDir` یا `getExternalFilesDir` |
| Cache | `cacheDir` |
| Sensitive data (tokens, keys) | Keystore + Tink |
| Large files | `getExternalFilesDir` |

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| sensitive data در plain text | Keystore/Tink استفاده کنید |
| `EncryptedSharedPreferences` جدید | Deprecated — Tink استفاده کنید |
| cache برای important data | `cacheDir` می‌تواند پاک شود |
| external storage بدون permission | `getExternalFilesDir` نیازی به permission ندارد |
| forget error handling | `try-catch` برای file operations |

---

## جمع‌بندی

در این جلسه file storage، cache، Keystore و secure storage options را یاد گرفتید.

**جلسهٔ بعد:** `16-local-data/session-116-paging3/` — Paging 3
