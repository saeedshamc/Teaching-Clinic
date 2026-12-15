# جلسه ۳۷ — اولین اپ Compose

## اهداف یادگیری

- ساختار یک پروژهٔ Compose را کامل بشناسید.
- `setContent` و Composable root را بفهمید.
- Material 3 `Scaffold` و `Surface` را استفاده کنید.
- `strings.xml` و resourceها را در Compose به کار ببرید.
- Preview و Live Edit را امتحان کنید.

## پیش‌نیازها

- جلسهٔ ۳۶ کامل شده باشد.
- Android Studio نصب و emulator آماده باشد.

## زمان پیشنهادی

۷۵ دقیقه.

---

## بخش ۱ — ساخت پروژه

در Android Studio:

1. **New Project → Empty Activity**
2. نام: `MyFirstApp` — package: `com.example.myfirstapp`
3. Language: **Kotlin** — Minimum SDK: **API 24**
4. Build configuration language: **Kotlin DSL**

ساختار ایجادشده:

```
app/
├── build.gradle.kts
└── src/main/
    ├── AndroidManifest.xml
    ├── java/com/example/myfirstapp/
    │   └── MainActivity.kt
    └── res/
        ├── values/strings.xml
        ├── values/themes.xml
        └── mipmap-*/ic_launcher.png
```

---

## بخش ۲ — MainActivity.kt

فایل پیش‌فرض:

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MyFirstAppTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    Greeting("Android")
                }
            }
        }
    }
}

@Composable
fun Greeting(name: String) {
    Text(text = "Hello $name!")
}
```

### setContent

`setContent` نقطهٔ ورود Compose است — Composable root را به Activity متصل می‌کند. Activity دیگر `setContentView` ندارد.

### Surface

`Surface` یک container با color و shape است که content را wrap می‌کند.

---

## بخش ۳ — Scaffold و ساختار UI

```kotlin
@Composable
fun MyApp() {
    Scaffold(
        topBar = { TopAppBar(title = { Text("My App") }) },
        bottomBar = { /* navigation bar */ }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
        ) {
            Text("Content")
        }
    }
}
```

`Scaffold` layout استاندارد Material است — topBar، bottomBar، FAB و content padding را مدیریت می‌کند.

---

## بخش ۴ — Resourceها در Compose

### string resource

`res/values/strings.xml`:

```xml
<string name="app_name">My First App</string>
<string name="greeting">سلام %1$s</string>
```

استفاده در Compose:

```kotlin
import androidx.compose.ui.res.stringResource

Text(stringResource(R.string.app_name))
Text(stringResource(R.string.greeting, "کاربر"))
```

### color resource

`res/values/colors.xml`:

```xml
<color name="primary">#6750A4</color>
```

```kotlin
val color = colorResource(R.color.primary)
```

---

## بخش ۵ — Preview

```kotlin
@Preview(showBackground = true, name = "Light")
@Composable
fun GreetingPreview() {
    MyFirstAppTheme {
        Greeting("Preview")
    }
}
```

Preview به شما اجازه می‌دهد بدون اجرا روی دستگاه، UI را در Android Studio ببینید. `@Preview` می‌تواند چند بار روی یک composable باشد.

---

## بخش ۶ — اجرا روی دستگاه

1. `Run > Run 'app'` یا Shift+F10
2. انتخاب emulator یا دستگاه واقعی
3. Logcat را باز کنید: `View > Tool Windows > Logcat`

---

## بخش ۷ — Project Structure عمیق‌تر

### AndroidManifest.xml

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <application
        android:allowBackup="true"
        android:label="@string/app_name"
        android:theme="@style/Theme.MyFirstApp">
        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
```

- `android:label` — نام اپ (از string resource)
- `android:theme` — theme اپ
- `intent-filter` — activity launcher

---

## بخش ۸ — libs.versions.toml

`gradle/libs.versions.toml` — version catalog مرکزی:

```toml
[versions]
agp = "8.7.3"
kotlin = "2.0.21"
compose-bom = "2024.12.01"

[libraries]
androidx-compose-bom = { group = "androidx.compose", name = "compose-bom", version.ref = "compose-bom" }
androidx-compose-ui = { group = "androidx.compose.ui", name = "ui" }
androidx-compose-material3 = { group = "androidx.compose.material3", name = "material3" }

[plugins]
android-application = { id = "com.android.application", version.ref = "agp" }
kotlin-android = { id = "org.jetbrains.kotlin.android", version.ref = "kotlin" }
```

مزیت: یک جای واحد برای versionها — بدون dependency hell.

---

## بخش ۹ — Gradle Kotlin DSL

`app/build.gradle.kts`:

```kotlin
plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
}

android {
    namespace = "com.example.myfirstapp"
    compileSdk = 35
    defaultConfig {
        applicationId = "com.example.myfirstapp"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"
    }
    buildFeatures { compose = true }
}

dependencies {
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.material3)
}
```

---

## بخش ۱۰ — Common Mistakes

| اشتباه | درست |
|---|---|
| `setContentView` با Compose | `setContent` |
| `findViewById` | Compose state و modifier |
| hardcoded string | `stringResource` |
| forget `@Composable` | همهٔ UI functions باید `@Composable` باشند |
| forget `setContent` | `onCreate` باید `setContent` را صدا بزند |
| import اشتباه Compose | `androidx.compose.*` نه `android.view.*` |

---

## جمع‌بندی

در این جلسه اولین اپ Compose را ساختید — `setContent`، `Scaffold`، resourceها، Preview و ساختار پروژه.

**جلسهٔ بعد:** `05-android-fundamentals/session-38-activity-lifecycle/` — Activity و Lifecycle
