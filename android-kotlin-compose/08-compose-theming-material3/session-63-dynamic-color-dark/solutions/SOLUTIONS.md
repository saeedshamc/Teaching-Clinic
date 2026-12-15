# راه‌حل تمرین‌های جلسه ۶۳

## آسان

```kotlin
val darkTheme = isSystemInDarkTheme()
```

```kotlin
if (Build.VERSION.SDK_INT >= 31) {
    dynamicLightColorScheme(context)
} else {
    lightColorScheme()
}
```

## متوسط

```kotlin
WindowCompat.getInsetsController(window, window.decorView).isAppearanceLightStatusBars = !darkTheme
```

## سخت

```kotlin
// DataStore — در فاز ۱۶
val darkMode by dataStore.data.collectAsState(initial = false)
```
