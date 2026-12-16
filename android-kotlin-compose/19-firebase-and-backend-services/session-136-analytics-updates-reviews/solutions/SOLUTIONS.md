# راه‌حل تمرین‌های جلسه ۱۳۶

## آسان

```kotlin
implementation(libs.firebase.analytics)
implementation(libs.play.review)
implementation(libs.play.app.update)
```

```kotlin
analytics.logEvent("button_tap", null)
```

## متوسط

```kotlin
val manager = AppUpdateManagerFactory.create(activity)
manager.appUpdateInfo.addOnSuccessListener { info ->
    if (info.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE) {
        manager.startUpdateFlowForResult(info, activity,
            AppUpdateOptions.defaultOptions(AppUpdateOptions.IMMEDIATE))
    }
}
```

```kotlin
val manager = ReviewManagerFactory.create(activity)
manager.requestReviewFlow().addOnCompleteListener { task ->
    if (task.isSuccessful) manager.launchReviewFlow(activity, task.result)
}
```

## سخت

```kotlin
AppUpdateOptions.defaultOptions(AppUpdateOptions.FLEXIBLE)
// register listener for download state
```

```kotlin
val params = Bundle().apply { putString("screen", "home") }
analytics.logEvent("screen_view", params)
```
