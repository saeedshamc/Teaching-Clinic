# راه‌حل تمرین‌های جلسه ۱۳۵

## آسان

```kotlin
implementation(libs.firebase.config)
implementation(libs.firebase.crashlytics)
```

```kotlin
remoteConfig.setDefaultsAsync(mapOf("welcome_message" to "Welcome!"))
```

## متوسط

```kotlin
remoteConfig.fetchAndActivate().addOnCompleteListener { task ->
    if (task.isSuccessful) {
        val msg = remoteConfig.getString("welcome_message")
    }
}
```

## سخت

```kotlin
crashlytics.recordException(e)
crashlytics.setCustomKey("user_id", userId)
```
