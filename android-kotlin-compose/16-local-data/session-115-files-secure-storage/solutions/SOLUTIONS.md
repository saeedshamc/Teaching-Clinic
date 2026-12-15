# راه‌حل تمرین‌های جلسه ۱۱۵

## آسان

```kotlin
class AppFileManager(private val context: Context) {
    fun saveTextFile(fileName: String, content: String): Boolean {
        return try {
            File(context.filesDir, fileName).writeText(content)
            true
        } catch (e: IOException) { false }
    }

    fun readTextFile(fileName: String): String? {
        return try {
            val file = File(context.filesDir, fileName)
            if (file.exists()) file.readText() else null
        } catch (e: IOException) { null }
    }
}
```

## متوسط

```kotlin
fun listFiles(): Array<String> = context.filesDir.list() ?: emptyArray()
fun deleteFile(fileName: String) = File(context.filesDir, fileName).delete()
```

## سخت

```kotlin
// Android Keystore
val keyStore = KeyStore.getInstance("AndroidKeyStore")
keyStore.load(null)
val keyGenerator = KeyGenerator.getInstance("AES", "AndroidKeyStore")
```
