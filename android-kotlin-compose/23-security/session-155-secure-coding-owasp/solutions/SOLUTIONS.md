# راه‌حل تمرین‌های جلسه ۱۵۵

## آسان

```kotlin
fun isValidEmail(email: String) =
    Patterns.EMAIL_ADDRESS.matcher(email).matches()

fun sanitizeInput(input: String) =
    input.replace(Regex("[<>\"'&]"), "")
```

## متوسط

```kotlin
fun hashPassword(password: String, salt: String): String {
    val digest = MessageDigest.getInstance("SHA-256")
    return digest.digest("$salt:$password".toByteArray())
        .joinToString("") { "%02x".format(it) }
}
```

```kotlin
webView.settings.apply {
    allowFileAccess = false
    allowContentAccess = false
}
```

## سخت

```kotlin
fun isAllowedDeepLink(uri: Uri) =
    uri.host in allowedHosts && uri.scheme == "https"
```
