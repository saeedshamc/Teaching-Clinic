# جلسه ۳۶ — نمای کلی پلتفرم Android

## اهداف یادگیری

- معماری پلتفرم Android و لایه‌های آن را بشناسید.
- Componentهای اصلی Android (Activity, Service, BroadcastReceiver, ContentProvider) را بشناسید.
- Application lifecycle و process model را درک کنید.
- ART، Dalvik و مدل اجرای اپلیکیشن را بفهمید.
- APK و AAB و ساختار package را بشناسید.

## پیش‌نیازها

- فازهای ۱ تا ۳ (Kotlin، OOP، Coroutine/Flow) کامل شده باشند.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — پلتفرم Android چیست؟

Android یک سیستم‌عامل موبایل مبتنی بر Linux kernel است که توسط Google توسعه می‌یابد. اپلیکیشن‌های Android با زبان Kotlin (یا Java) و با استفاده از Android SDK ساخته می‌شوند.

### لایه‌های پلتفرم

```
┌─────────────────────────────────┐
│   اپلیکیشن‌ها (Apps)            │
├─────────────────────────────────┤
│   Application Framework          │
│   (Activity, Service,           │
│    BroadcastReceiver,           │
│    ContentProvider,             │
│    View system, Notifications)  │
├─────────────────────────────────┤
│   ART (Android Runtime)          │
│   + Core Libraries               │
├─────────────────────────────────┤
│   Hardware Abstraction Layer     │
├─────────────────────────────────┤
│   Linux Kernel                   │
└─────────────────────────────────┘
```

### Application Framework

این لایه APIهای اصلی Android را در اختیار اپلیکیشن قرار می‌دهد:

- **Activity** — صفحه/صفحه‌ای از اپ
- **Service** — کار در پس‌زمینه
- **BroadcastReceiver** — دریافت رویدادهای سیستم
- **ContentProvider** — اشتراک‌گذاری داده بین اپ‌ها
- **Intent** — پیام‌رسانی بین componentها
- **Resource Manager** — مدیریت string، image، layout
- **Notification Manager** — اعلان‌ها
- **Window Manager** — مدیریت پنجره‌ها

---

## بخش ۲ — Componentهای Android

### Activity

یک صفحهٔ UI در اپلیکیشن. هر Activity یک پنجره دارد که UI را نمایش می‌دهد.

```kotlin
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
    }
}
```

در Compose:

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MyApp()
        }
    }
}
```

### Service

کار طولانی‌مدت در پس‌زمینه بدون UI:

```kotlin
class MyService : Service() {
    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        // کار پس‌زمینه
        return START_STICKY
    }
}
```

### BroadcastReceiver

دریافت رویدادهای سیستم (مثل battery low، boot completed):

```kotlin
class MyReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        // هندل رویداد
    }
}
```

### ContentProvider

اشتراک‌گذاری داده بین اپلیکیشن‌ها (مثل Contacts، Calendar):

```kotlin
class MyProvider : ContentProvider() {
    override fun query(uri: Uri, projection: Array<out String>?, ...): Cursor? {
        // برگرداندن داده
    }
}
```

---

## بخش ۳ — Application Lifecycle

### Process Lifecycle

Android processها را مدیریت می‌کند و وقتی حافظه کم شود، processهای کم‌اهمیت را می‌کشد:

1. **Foreground** — کاربر در حال استفاده است (Activity در foreground)
2. **Visible** — Activity در foreground نیست ولی visible است
3. **Service** — Service در حال اجرا است
4. **Background** — Activity در پس‌زمینه است
5. **Empty** — فقط process cache است — اولین چیزی که کشته می‌شود

### Activity Lifecycle

```
onCreate → onStart → onResume → onPause → onStop → onDestroy
              ↑                              ↓
              └──────── onRestart ←──────────┘
```

| Callback | وقتی صدا زده می‌شود |
|---|---|
| `onCreate` | اولین بار که Activity ساخته می‌شود |
| `onStart` | Activity در حال visible شدن است |
| `onResume` | Activity در foreground و قابل تعامل است |
| `onPause` | Activity هنوز visible است ولی focus ندارد |
| `onStop` | Activity دیگر visible نیست |
| `onDestroy` | Activity در حال destroy شدن است |
| `onRestart` | Activity از stopped به started برمی‌گردد |

---

## بخش ۴ — ART و Dalvik

### Dalvik (قدیمی)

- Dalvik Virtual Machine تا Android 4.4 استفاده می‌شد
- Just-in-Time (JIT) compilation — کد در runtime کامپایل می‌شد
- کندتر بود

### ART (Android Runtime) — از Android 5.0

- Ahead-of-Time (AOT) compilation — کد در install time کامپایل می‌شود
- `classes.dex` → native code
- سریع‌تر و battery-friendly‌تر
- از Android 7.0 از hybrid JIT+AOT استفاده می‌کند

### APK و AAB

- **APK (Android Package)** — فایل نصب نهایی، برای هر device جداگانه
- **AAB (Android App Bundle)** — فرمت ‌شده برای Play Store، کوچک‌تر، بهینه برای هر device

---

## بخش ۵ — Intent و Component Communication

### Explicit Intent

برای componentهای مشخص در همان اپ:

```kotlin
val intent = Intent(this, DetailActivity::class.java)
intent.putExtra("id", 123)
startActivity(intent)
```

### Implicit Intent

برای componentهای سیستم یا اپ‌های دیگر:

```kotlin
val intent = Intent(Intent.ACTION_VIEW)
intent.data = Uri.parse("https://example.com")
startActivity(intent)
```

### Intent Resolution

Android intent را به component مناسب می‌فرستد:

```
Intent (action, data, category)
    ↓
Package Manager جستجو می‌کند
    ↓
Component مناسب پیدا می‌شود
    ↓
startActivity
```

---

## بخش ۶ — Resourceها

Android resourceها را از code جدا می‌کند:

```
res/
├── values/          # string.xml, colors.xml, themes.xml
├── drawable/        # images, vectors, shapes
├── layout/          # XML layouts (legacy)
├── mipmap/          # app icons
└── raw/             # arbitrary files
```

```kotlin
// دسترسی به resource
val text = getString(R.string.app_name)
val color = getColor(R.color.primary)
val drawable = getDrawable(R.drawable.logo)
```

---

## بخش ۷ — Gradle و Build System

### ساختار پروژه

```
MyApp/
├── settings.gradle.kts    # Gradle settings + plugins
├── build.gradle.kts       # root build config
├── gradle.properties      # Gradle properties
├── gradle/
│   ├── libs.versions.toml # version catalog
│   └── wrapper/
└── app/
    ├── build.gradle.kts   # app module config
    └── src/
        ├── main/
        │   ├── AndroidManifest.xml
        │   ├── java/      # Kotlin/Java code
        │   └── res/       # resources
        ├── test/          # unit tests
        └── androidTest/   # instrumented tests
```

### Build Types

```kotlin
buildTypes {
    debug { isMinifyEnabled = false }
    release { isMinifyEnabled = true }
}
```

---

## بخش ۸ — Common Pitfalls

| اشتباه | درست |
|---|---|
| کار طولانی در main thread | Coroutine یا WorkManager |
| `AsyncTask` | Coroutine یا WorkManager |
| hardcoded string | `strings.xml` resource |
| hardcoded color | `colors.xml` resource |
| `runOnUiThread` در همه‌جا | StateFlow یا Compose state |
| `Fragment` برای همه‌چیز | Navigation Compose |
| عدم مدیریت lifecycle | `LifecycleOwner` و `repeatOnLifecycle` |

---

## جمع‌بندی

در این جلسه پلتفرم Android، Componentها، lifecycle، ART، Intent و Gradle را یاد گرفتید.

**جلسهٔ بعد:** `05-android-fundamentals/session-37-first-compose-app/` — اولین اپ Compose
