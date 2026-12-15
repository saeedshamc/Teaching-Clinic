# جلسه ۴۱ — Context

## اهداف یادگیری

- Context را بفهمید — چه هست و چرا لازم است.
- Application Context و Activity Context را تشخیص دهید.
- `LocalContext` در Compose را استفاده کنید.
- memory leak با Context را بشناسید.
- Context در ViewModel و Repository را درک کنید.

## پیش‌نیازها

- جلسهٔ ۴۰ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — Context چیست؟

`Context` یک شیء است که به اپلیکیشن و محیط آن دسترسی می‌دهد:

- دسترسی به resourceها (`getString`, `getDrawable`)
- دسترسی به system services (`getSystemService`)
- دسترسی به فایل‌ها و دیتابیس
- start کردن Activity یا Service

### چه چیزهایی Context می‌دهد؟

```kotlin
val context = this  // در Activity

// resource
context.getString(R.string.app_name)

// system service
val pm = context.getSystemService(Context.POWER_SERVICE) as PowerManager

// فایل
val file = File(context.filesDir, "data.txt")

// start activity
context.startActivity(intent)
```

---

## بخش ۲ — انواع Context

### Application Context

```kotlin
val appContext = applicationContext
```

- به کل اپلیکیشن دسترسی دارد
- lifecycle مستقل از Activity — برای کارهای بلندمدت
- برای singleton objects و repositories مناسب است

### Activity Context

```kotlin
val activityContext = this  // در Activity
```

- به Activity خاص دسترسی دارد
- lifecycle محدود به Activity — وقتی Activity destroy شود، context هم invalid می‌شود
- برای UI-related کارها مناسب است

### Service Context

```kotlin
val serviceContext = this  // در Service
```

---

## بخش ۳ — LocalContext در Compose

در Compose، `LocalContext` به context فعلی دسترسی می‌دهد:

```kotlin
import androidx.compose.ui.platform.LocalContext

@Composable
fun MyScreen() {
    val context = LocalContext.current

    Button(onClick = {
        Toast.makeText(context, "Clicked!", Toast.LENGTH_SHORT).show()
    }) {
        Text("Click me")
    }
}
```

`LocalContext.current` معمولاً Activity Context است — برای کارهای UI مناسب است.

برای Application Context در Compose:

```kotlin
val appContext = LocalContext.current.applicationContext
```

---

## بخش ۴ — Context و Memory Leak

### مشکل

اگر یک static variable یا singleton یک Activity Context را نگه دارد، Activity در memory می‌ماند:

```kotlin
// BAD — memory leak
class MySingleton {
    companion object {
        lateinit var context: Context
    }
}

// در Activity
MySingleton.context = this  // Activity context!
```

### راه‌حل

```kotlin
// GOOD — application context
MySingleton.context = applicationContext
```

---

## بخش ۵ — Context در ViewModel

ViewModel نباید Activity Context را نگه دارد — به جای آن از `Application` استفاده کنید:

```kotlin
class MyViewModel(application: Application) : AndroidViewModel(application) {
    private val appContext = application.applicationContext

    fun doSomething() {
        val string = appContext.getString(R.string.app_name)
    }
}
```

یا از Hilt/Koin برای inject کردن dependencies استفاده کنید.

---

## بخش ۶ — ContextWrapper

برای تغییر رفتار Context:

```kotlin
class MyContextWrapper(base: Context) : ContextWrapper(base) {
    override fun getString(id: Int): String {
        return "Custom: ${super.getString(id)}"
    }
}
```

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| Activity Context در singleton | Application Context |
| `LocalContext` در ViewModel | `AndroidViewModel(application)` |
| فراموش کردن `applicationContext` | برای کارهای بلندمدت از app context استفاده کنید |
| `context` در static field | هرگز static نکنید — memory leak |
| استفاده از Activity Context در background | Application Context |

---

## بخش ۸ — Legacy: Context در همه‌جا

در گذشته (Java era)، Context در همه‌جا پاس داده می‌شد — Activity به Fragment، Fragment به Adapter و... امروزه با DI (Hilt/Koin) این مشکل حل شده است.

---

## جمع‌بندی

در این جلسه Context، انواع آن، `LocalContext` در Compose و memory leak را یاد گرفتید.

**جلسهٔ بعد:** `05-android-fundamentals/session-42-runtime-permissions/` — Runtime Permission
