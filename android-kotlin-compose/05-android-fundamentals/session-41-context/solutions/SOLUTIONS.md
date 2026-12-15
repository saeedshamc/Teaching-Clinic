# راه‌حل تمرین‌های جلسه ۴۱

## آسان

```kotlin
val context = LocalContext.current
```

```kotlin
Toast.makeText(context, "Hello", Toast.LENGTH_SHORT).show()
```

```kotlin
val appContext = context.applicationContext
```

## متوسط

```kotlin
val appName = context.getString(R.string.app_name)
```

```kotlin
val pm = context.getSystemService(Context.POWER_SERVICE) as PowerManager
```

## سخت

```kotlin
// leak
class Singleton {
    companion object { lateinit var context: Context }
}
Singleton.context = activity // BAD

// fix
Singleton.context = applicationContext // GOOD
```

```kotlin
class MyViewModel(app: Application) : AndroidViewModel(app) {
    private val ctx = app.applicationContext
}
```
