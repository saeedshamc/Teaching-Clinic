# جلسه ۱۳۵ — Remote Config و Crashlytics

## اهداف یادگیری

- Firebase Remote Config برای feature flags بدون release.
- `fetchAndActivate` برای دریافت مقادیر.
- `setDefaultsAsync` برای fallback.
- Firebase Crashlytics برای crash reporting.
- `recordException` برای non-fatal errors.

## پیش‌نیازها

- جلسهٔ ۱۳۴ کامل شده باشد.
- Firebase Console با Remote Config و Crashlytics فعال.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
implementation(libs.firebase.config)
implementation(libs.firebase.crashlytics)
```

Crashlytics به `google-services` plugin و `firebase-crashlytics-gradle` plugin نیاز دارد — در نسخه‌های جدید BoM آن را به‌صورت خودکار اضافه می‌کند.

---

## بخش ۲ — Remote Config Setup

```kotlin
val remoteConfig = Firebase.remoteConfig.apply {
    setConfigSettingsAsync(remoteConfigSettings {
        minimumFetchIntervalInSeconds = 3600 // 1 hour
    })
    setDefaultsAsync(mapOf(
        "welcome_message" to "Welcome!",
        "feature_enabled" to false
    ))
}
```

---

## بخش ۳ — Fetch و Activate

```kotlin
remoteConfig.fetchAndActivate()
    .addOnCompleteListener { task ->
        if (task.isSuccessful) {
            val msg = remoteConfig.getString("welcome_message")
            val enabled = remoteConfig.getBoolean("feature_enabled")
        }
    }
```

| Method | Type |
|---|---|
| `getString(key)` | String |
| `getLong(key)` | Long |
| `getDouble(key)` | Double |
| `getBoolean(key)` | Boolean |

---

## بخش ۴ — Crashlytics

```kotlin
val crashlytics = FirebaseCrashlytics.getInstance()

// Non-fatal
crashlytics.recordException(e)

// Custom keys
crashlytics.setCustomKey("user_id", userId)
crashlytics.setCustomKey("level", "premium")

// User ID
crashlytics.setUserId(userId)
```

Crashlytics به‌صورت خودکار fatal crashها را ثبت می‌کند — `recordException` برای خطاهایی است که نمی‌خواهید اپ را ببندند.

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| `minimumFetchIntervalInSeconds = 0` در production | حداقل ۳۶۰۰ ثانیه برای release |
| بدون `setDefaultsAsync` | همیشه defaults بگذارید |
| `fetch()` بدون `activate()` | `fetchAndActivate()` یکجا استفاده کنید |
| `recordException` برای fatal crash | فقط non-fatal — fatal خودکار است |
| `setUserId` با PII | فقط ID ناشناس استفاده کنید |

---

## جمع‌بندی

در این جلسه Remote Config و Crashlytics را یاد گرفتید.

**جلسهٔ بعد:** `19-firebase-and-backend-services/session-136-analytics-updates-reviews/` — Analytics، In-App Update و Review
