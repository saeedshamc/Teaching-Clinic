# جلسه ۴۵ — دیباگ و Logcat

## اهداف یادگیری

- Logcat را بشناسید و فیلتر کنید.
- Breakpoint و debugger را استفاده کنید.
- `Log` class و logging best practices را بفهمید.
- Android vitals و crash reporting را بشناسید.
- `adb` commands پایه را یاد بگیرید.
- Common debugging techniques را بشناسید.

## پیش‌نیازها

- جلسهٔ ۴۴ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Logcat

Logcat تمام logهای سیستم و اپلیکیشن را نشان می‌دهد:

```
View > Tool Windows > Logcat
```

یا از command line:

```bash
adb logcat
```

### Log Levels

```kotlin
Log.v("TAG", "Verbose")     // detailed — همه چیز
Log.d("TAG", "Debug")       // debug info
Log.i("TAG", "Info")        // general info
Log.w("TAG", "Warning")     // warning
Log.e("TAG", "Error")       // error
Log.wtf("TAG", "Fatal")     // what a terrible failure
```

### فیلتر کردن

```
# فقط اپ شما
tag:MyApp

# فقط errorها
priority:E

# فقط اپ شما + error
package:com.example.myapp priority:E
```

### Best Practice برای Tag

```kotlin
private const val TAG = "MyActivity"

Log.d(TAG, "onCreate called")
```

یا از `Timber` library:

```kotlin
Timber.d("onCreate called")
```

---

## بخش ۲ — Breakpoint و Debugger

### تنظیم Breakpoint

روی خط کد کلیک کنید — نقطهٔ قرمز ظاهر می‌شود.

### Debug Mode

`Run > Debug 'app'` یا Shift+F9

### Debugger Controls

| دکمه | عملکرد |
|---|---|
| Resume (F9) | ادامه اجرا |
| Pause | مکث |
| Step Over (F8) | خط بعدی بدون ورود به function |
| Step Into (F7) | ورود به function |
| Step Out (Shift+F8) | خروج از function |
| Evaluate Expression | ارزیابی expression |

### Watch Variables

در debugger panel، variableها را watch کنید تا مقادیرشان را ببینید.

---

## بخش ۳ — Layout Inspector

`Tools > Layout Inspector` — UI hierarchy را inspect کنید:

- کدام composable کجاست
- size و position
- recomposition count
- state changes

---

## بخش ۴ — adb Commands

```bash
# logcat
adb logcat -s MyApp:D

# install APK
adb install app-debug.apk

# uninstall
adb uninstall com.example.myapp

# shell
adb shell

# screen record
adb shell screenrecord /sdcard/demo.mp4

# pull file
adb pull /sdcard/file.txt .

# dumpsys — system info
adb shell dumpsys activity activities
```

---

## بخش ۵ — Common Debugging Techniques

### ۱. Print debugging

```kotlin
Log.d(TAG, "value = $value")
println("value = $value")  // در Logcat هم می‌آید
```

### ۲. Breakpoint debugging

```kotlin
// روی این خط breakpoint بگذارید
doSomething()
```

### ۳. Layout Inspector

برای بررسی UI hierarchy و recomposition.

### ۴. Network Inspector

`App Inspection > Network Inspector` — HTTP requests را ببینید.

### ۵. Database Inspector

`App Inspection > Database Inspector` — Room database را ببینید.

---

## بخش ۶ — Crash Handling

### Try-Catch

```kotlin
try {
    riskyOperation()
} catch (e: Exception) {
    Log.e(TAG, "Error", e)
}
```

### Crashlytics (در فاز Firebase)

```kotlin
FirebaseCrashlytics.getInstance().recordException(e)
```

---

## بخش ۷ — ANR و Crash

### ANR (Application Not Responding)

وقتی main thread بیش از ۵ ثانیه block شود:

```
Application Not Responding
```

راه‌حل: کار طولانی را به background thread ببرید.

### Crash

```
FATAL EXCEPTION: main
```

در Logcat با `priority:E` فیلتر کنید.

---

## بخش ۸ — Common Mistakes

| اشتباه | درست |
|---|---|
| `Log` بدون tag | همیشه tag استفاده کنید |
| log در production | `BuildConfig.DEBUG` را چک کنید |
| فراموش کردن `super.onX()` | همیشه super را صدا بزنید |
| کار طولانی در main thread | Coroutine یا background thread |
| نادیده گرفتن crash logs | همیشه Logcat را چک کنید |

---

## بخش ۹ — Timber Library

```kotlin
// dependency
implementation("com.jakewharton.timber:timber:5.0.1")

// Application class
class MyApp : Application() {
    override fun onCreate() {
        super.onCreate()
        if (BuildConfig.DEBUG) {
            Timber.plant(Timber.DebugTree())
        }
    }
}

// استفاده
Timber.d("Debug message")
Timber.e("Error: %s", e.message)
```

---

## جمع‌بندی

در این جلسه Logcat، debugger، adb، debugging techniques و crash handling را یاد گرفتید.

**فاز بعدی:** فاز ۵ — مبانی Compose (جلسات ۴۶–۴۹)
