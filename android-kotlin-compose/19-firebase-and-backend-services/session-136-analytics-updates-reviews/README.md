# جلسه ۱۳۶ — Analytics، In-App Update و Review

## اهداف یادگیری

- Firebase Analytics برای رویدادها.
- `logEvent` برای custom events.
- Play In-App Update برای به‌روزرسانی بدون Play Store.
- `AppUpdateManager` و `AppUpdateOptions`.
- Play In-App Review برای درخواست امتیاز.
- `ReviewManager` و `launchReviewFlow`.

## پیش‌نیازها

- جلسهٔ ۱۳۵ کامل شده باشد.
- اپ باید روی Play Store منتشر شده باشد (برای update/review واقعی).

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```toml
firebase-analytics = { group = "com.google.firebase", name = "firebase-analytics" }
play-review = { group = "com.google.android.play", name = "review", version.ref = "play-review" }
play-app-update = { group = "com.google.android.play", name = "app-update", version.ref = "play-app-update" }
```

```kotlin
implementation(libs.firebase.analytics)
implementation(libs.play.review)
implementation(libs.play.review.ktx)
implementation(libs.play.app.update)
implementation(libs.play.app.update.ktx)
```

---

## بخش ۲ — Analytics

```kotlin
val analytics = Firebase.analytics

// Custom event
analytics.logEvent("button_tap", null)

// With params
val params = Bundle().apply {
    putString(FirebaseAnalytics.Param.SCREEN_NAME, "home")
    putString(FirebaseAnalytics.Param.ITEM_NAME, "button")
}
analytics.logEvent(FirebaseAnalytics.Event.SELECT_CONTENT, params)
```

رویدادهای خودکار: `first_open`, `session_start`, `screen_view`.

---

## بخش ۳ — In-App Update

```kotlin
val manager = AppUpdateManagerFactory.create(activity)

manager.appUpdateInfo.addOnSuccessListener { info ->
    if (info.updateAvailability() ==
        UpdateAvailability.UPDATE_AVAILABLE &&
        info.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE)
    ) {
        val launcher = rememberLauncherForActivityResult(
            ActivityResultContracts.StartIntentSenderForResult()
        ) { /* result */ }
        manager.startUpdateFlowForResult(
            info,
            launcher,
            AppUpdateOptions.defaultOptions(AppUpdateType.IMMEDIATE)
        )
    }
}
```

| Type | رفتار |
|---|---|
| `IMMEDIATE` | تمام صفحه، بلاک تا نصب |
| `FLEXIBLE` | دانلود در پس‌زمینه + restart |

---

## بخش ۴ — In-App Review

```kotlin
val manager = ReviewManagerFactory.create(activity)

manager.requestReviewFlow().addOnCompleteListener { task ->
    if (task.isSuccessful) {
        manager.launchReviewFlow(activity, task.result)
            .addOnCompleteListener { /* ... */ }
    }
}
```

> Google سهمیهٔ review را محدود می‌کند — نمی‌توانید هر بار نشان دهید.

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| `logEvent` با نام event تکراری | نام‌های یکتا استفاده کنید |
| review را هر بار درخواست کنید | فقط پس از موفقیت کاربر |
| `IMMEDIATE` برای همه | `FLEXIBLE` برای تجربهٔ بهتر |
| بدون `addOnCompleteListener` | همیشه handle کنید |
| `google-services.json` بدون Play | برای review/update باید روی Play باشد |

---

## جمع‌بندی

در این جلسه Analytics، In-App Update و In-App Review را یاد گرفتید.

**جلسهٔ بعد:** `19-firebase-and-backend-services/session-137-firebase-chat-project/` — پروژه چت Firebase
