# جلسه ۱۵۵ — Secure Coding و OWASP

## اهداف یادگیری

- OWASP Mobile Top 10 برای Android.
- Input validation و sanitization.
- Password hashing با salt.
- WebView hardening.
- Deep link validation.
- عدم log کردن دادهٔ حساس.

## پیش‌نیازها

- آشنایی با Android security basics.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — OWASP Mobile Top 10

| ریسک | توضیح |
|---|---|
| Improper Credential Usage | token در plain text |
| Inadequate Supply Chain | dependency آلوده |
| Insecure Authentication | weak auth |
| Insufficient Input/Output Validation | injection |
| Insecure Communication | HTTP cleartext |
| Inadequate Privacy Controls | PII leak |
| Insufficient Binary Protections | easy reverse engineering |
| Security Misconfiguration | exported components |
| Insecure Data Storage | plain text storage |
| Insufficient Cryptography | weak crypto |

---

## بخش ۲ — Input Validation

```kotlin
fun isValidEmail(email: String) =
    Patterns.EMAIL_ADDRESS.matcher(email).matches()

fun sanitizeInput(input: String) =
    input.replace(Regex("[<>\"'&]"), "")
```

هرگز به input کاربر اعتماد نکنید — نه در client، نه در server.

---

## بخش ۳ — Password Hashing

```kotlin
fun hashPassword(password: String, salt: String): String {
    val digest = MessageDigest.getInstance("SHA-256")
    val bytes = digest.digest("$salt:$password".toByteArray())
    return bytes.joinToString("") { "%02x".format(it) }
}
```

> SHA-256 برای password کافی نیست — از `bcrypt` یا `Argon2` استفاده کنید. این فقط برای demo است.

---

## بخش ۴ — WebView Hardening

```kotlin
webView.settings.apply {
    javaScriptEnabled = true // فقط اگر لازم است
    domStorageEnabled = false
    allowFileAccess = false
    allowContentAccess = false
}
```

`allowFileAccess` و `allowContentAccess` را false نگه دارید مگر اینکه واقعاً لازم باشد.

---

## بخش ۵ — Deep Link Validation

```kotlin
fun isAllowedDeepLink(uri: Uri): Boolean {
    val allowedHosts = setOf("example.com", "app.example.com")
    return uri.host in allowedHosts && uri.scheme == "https"
}
```

هرگز deep link را بدون validation باز نکنید.

---

## بخش ۶ — Logging

```kotlin
// BAD
Log.d("AUTH", "password=$password")

// GOOD
Log.d("AUTH", "login attempt for user=$username")
```

هرگز token، password یا PII را log نکنید.

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| trust به input | همیشه validate کنید |
| password plain text | hash + salt |
| WebView بدون hardening | settings را محدود کنید |
| deep link بدون check | host و scheme را validate کنید |
| log دادهٔ حساس | فقط non-sensitive info |

---

## جمع‌بندی

در این جلسه OWASP Mobile Top 10 و secure coding practices را یاد گرفتید.

**جلسهٔ بعد:** `23-security/session-156-obfuscation-secrets/` — Obfuscation و مدیریت Secrets
