# راه‌حل تمرین‌های جلسه ۴۵

## آسان

```kotlin
private const val TAG = "MyActivity"
Log.d(TAG, "onCreate")
```

## متوسط

- Breakpoint: کلیک روی خط → Run > Debug
- Layout Inspector: Tools > Layout Inspector
- `adb logcat -s MyActivity:D`

## سخت

```kotlin
// dependency
dependencies { implementation("com.jakewharton.timber:timber:5.0.1") }

// Application
Timber.plant(Timber.DebugTree())

// use
Timber.d("Debug message")
```

```kotlin
// crash
throw RuntimeException("Test crash")
// Logcat → FATAL EXCEPTION: main
```
