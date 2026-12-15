# جلسه ۳۸ — Activity و Lifecycle

## اهداف یادگیری

- Activity lifecycle را کامل بشناسید.
- `savedInstanceState` و process death را مدیریت کنید.
- `LifecycleOwner` و `repeatOnLifecycle` را استفاده کنید.
- State در Compose با lifecycle آشنا شوید.
- Legacy `onSaveInstanceState` را بشناسید.

## پیش‌نیازها

- جلسهٔ ۳۷ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Activity Lifecycle callbacks

```kotlin
class MainActivity : ComponentActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // اولین بار یا بعد از process death
    }

    override fun onStart() {
        super.onStart()
        // Activity در حال visible شدن
    }

    override fun onResume() {
        super.onResume()
        // Activity در foreground — قابل تعامل
    }

    override fun onPause() {
        super.onPause()
        // Activity هنوز visible ولی focus ندارد
    }

    override fun onStop() {
        super.onStop()
        // Activity دیگر visible نیست
    }

    override fun onDestroy() {
        super.onDestroy()
        // Activity در حال destroy شدن
    }

    override fun onRestart() {
        super.onRestart()
        // از stopped به started برمی‌گردد
    }
}
```

### ترتیب lifecycle

```
App start:
onCreate → onStart → onResume

Home button:
onPause → onStop

Back to app:
onRestart → onStart → onResume

Rotate:
onPause → onStop → onDestroy → onCreate → onStart → onResume
```

---

## بخش ۲ — savedInstanceState

وقتی Activity rotate می‌شود یا process kill می‌شود، state را می‌توانید ذخیره کنید:

```kotlin
override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    val count = savedInstanceState?.getInt("count") ?: 0
}

override fun onSaveInstanceState(outState: Bundle) {
    outState.putInt("count", count)
    super.onSaveInstanceState(outState)
}
```

### Compose: rememberSaveable

در Compose به جای `onSaveInstanceState` از `rememberSaveable` استفاده می‌کنیم (جزئیات در فاز بعد):

```kotlin
var count by rememberSaveable { mutableStateOf(0) }
```

---

## بخش ۳ — Process Death

Android وقتی حافظه کم شود process را می‌کشد. وقتی کاربر برگردد:

- Activity stack restore می‌شود
- `onCreate` با `savedInstanceState != null` صدا زده می‌شود
- View state و Compose state (اگر `rememberSaveable`) برمی‌گردد

**قانون:** هر state مهمی را یا در `rememberSaveable` یا در ViewModel نگه دارید.

---

## بخش ۴ — Lifecycle-aware با Flow

برای collect کردن Flow فقط وقتی Activity در foreground است:

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            val lifecycleOwner = LocalLifecycleOwner.current
            LaunchedEffect(lifecycleOwner) {
                lifecycleOwner.lifecycle.repeatOnLifecycle(Lifecycle.State.STARTED) {
                    viewModel.uiState.collect { state ->
                        // update UI
                    }
                }
            }
        }
    }
}
```

`repeatOnLifecycle(STARTED)` — collection فقط وقتی lifecycle حداقل STARTED است؛ وقتی STOPPED شد collection pause می‌شود و resources آزاد می‌شوند.

---

## بخش ۵ — Lifecycle Events در Compose

```kotlin
@Composable
fun LifecycleDemo() {
    val lifecycleOwner = LocalLifecycleOwner.current
    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            when (event) {
                Lifecycle.Event.ON_RESUME -> println("Resumed")
                Lifecycle.Event.ON_PAUSE -> println("Paused")
                Lifecycle.Event.ON_STOP -> println("Stopped")
                else -> {}
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose {
            lifecycleOwner.lifecycle.removeObserver(observer)
        }
    }
}
```

---

## بخش ۶ — Activity Result API

برای گرفتن نتیجه از Activity دیگر (مثل دوربین یا permission):

```kotlin
val launcher = rememberLauncherForActivityResult(
    contract = ActivityResultContracts.StartActivityForResult()
) { result ->
    if (result.resultCode == RESULT_OK) {
        val data = result.data
    }
}

Button(onClick = {
    launcher.launch(Intent(this, OtherActivity::class.java))
}) { Text("Open") }
```

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| state در `remember` برای دادهٔ مهم | `rememberSaveable` یا ViewModel |
| collect Flow بدون lifecycle | `repeatOnLifecycle(STARTED)` |
| کار طولانی در `onCreate` | Coroutine در ViewModel |
| فراموش کردن `super.onX()` | همیشه `super` را اول صدا بزنید |
| ذخیره state در static variable | ViewModel یا SavedStateHandle |

---

## بخش ۸ — Legacy: AsyncTask و Loader

در گذشته برای کار پس‌زمینه از `AsyncTask` و `Loader` استفاده می‌شد — هر دو deprecated هستند. جایگزین مدرن: **Coroutines + ViewModel + Flow**.

---

## جمع‌بندی

در این جلسه Activity lifecycle، `savedInstanceState`، `repeatOnLifecycle` و Activity Result API را یاد گرفتید.

**جلسهٔ بعد:** `05-android-fundamentals/session-39-manifest-and-intents/` — Manifest و Intent
