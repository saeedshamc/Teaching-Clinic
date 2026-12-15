# جلسه ۳ — اولین پروژه و Git

## اهداف یادگیری

- اولین پروژهٔ Kotlin/JVM و اولین اپ Compose را بسازید.
- ساختار فایل‌های یک پروژهٔ Android را بشناسید.
- فایل‌های Gradle (`settings.gradle.kts`, `build.gradle.kts`, `libs.versions.toml`) را درک کنید.
- Git را راه‌اندازی کنید، `.gitignore` مناسب اندروید بسازید و اولین push را انجام دهید.

## پیش‌نیازها

- جلسات ۱ و ۲ کامل شده باشند.
- Git نصب باشد (`git --version`).

## زمان پیشنهادی

۹۰ دقیقه.

---

## بخش ۱ — ساخت اولین پروژهٔ Kotlin/JVM

### از Android Studio

1. **File → New → New Project** → تب **Kotlin** → **Kotlin Multiplatform** یا **Kotlin JVM** → Next.
2. نام: `HelloKotlin`، language: Kotlin، build system: Gradle Kotlin DSL.
3. یک فایل `src/main/kotlin/Main.kt` با این محتوا:

```kotlin
fun main() {
    println("Hello from Kotlin JVM!")
}
```

4. دکمهٔ Run (▶) کنار `main` را بزنید.

### از ترمینال (بدون IDE)

اگر فقط می‌خواهید سریع اجرا کنید، `kotlinc` کافی است:

```bash
kotlinc Main.kt -include-runtime -d hello.jar
java -jar hello.jar
```

> نکته: در پروژه‌های واقعی همیشه از Gradle استفاده می‌کنیم، نه kotlinc دستی.

---

## بخش ۲ — ساخت اولین اپ Compose

1. **File → New → New Project** → **Empty Activity** (یا **Empty Views Activity** — بسته به نسخه).
2. نام: `FirstComposeApp`، package name: `com.example.firstcompose`، language: **Kotlin**، **Jetpack Compose: Yes**.
3. minSdk را روی ۲۴ یا بالاتر بگذارید.
4. Finish → منتظر Gradle sync بمانید.
5. کد پیش‌فرض `MainActivity.kt` را ببینید:

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            FirstComposeAppTheme {
                Surface(modifier = Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
                    Greeting("Android")
                }
            }
        }
    }
}
```

6. روی emulator یا دستگاه Run بزنید.

---

## بخش ۳ — ساختار پروژهٔ Android

```
FirstComposeApp/
├── app/                          # ماژول اصلی اپ
│   ├── build.gradle.kts          # تنظیمات build ماژول app
│   └── src/
│       ├── main/
│       │   ├── AndroidManifest.xml   # تعاریف Activity، permission، ...
│       │   ├── java/com/example/...  # کد Kotlin/Java
│       │   └── res/                  # Resourceها (layout, values, drawable, ...)
│       ├── test/                  # Unit test
│       └── androidTest/           # UI/instrumentation test
├── gradle/
│   └── libs.versions.toml         # Version Catalog — همهٔ نسخه‌ها اینجا
├── gradle.properties              # تنظیمات Gradle
├── build.gradle.kts               # build سراسری
├── settings.gradle.kts            # تنظیمات پروژه
├── local.properties               # sdk.dir (نباید commit شود!)
└── gradlew / gradlew.bat          # Gradle Wrapper
```

### فایل‌های کلیدی

- **`settings.gradle.kts`**: `pluginManagement` و `dependencyResolutionManagement` — تعریف version catalog.
- **`libs.versions.toml`**: تمام نسخه‌ها و dependencyها با alias — مثل `androidx.compose.material3:material3`.
- **`app/build.gradle.kts`**: `applicationId`، `compileSdk`، `minSdk`، `targetSdk`، dependencies.
- **`AndroidManifest.xml`**: Activityها، permissionها، intent-filterها.

---

## بخش ۴ — Git و `.gitignore`

### gitignore اندروید

این فایل `.gitignore` را در ریشهٔ پروژه بسازید:

```gitignore
*.iml
.gradle/
/local.properties
/.idea/
.DS_Store
/build
/captures
.externalNativeBuild
.cxx
local.properties
app/build/
```

### مراحل Git

```bash
git init
git config user.name "Your Name"
git config user.email "you@example.com"
git add .
git commit -m "chore: initial project setup"
# اتصال به GitHub
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

> `local.properties` حاوی مسیر SDK شماست و **هرگز نباید commit شود** — چون مسیر ماشین شماست.

### فایل‌های حساس که نباید commit شوند

- `local.properties` — مسیر SDK
- `google-services.json` — اگر کلید واقعی دارد
- `*.keystore`, `*.jks` — keystore امضا
- `build/`, `.gradle/`, `.idea/` — خروجی‌ها و cache

برای مواردی مثل `google-services.json` می‌توانید template با نام `google-services.json.example` بسازید.

---

## بخش ۵ — اولین commit و push

1. `git status` را چک کنید — باید فقط فایل‌های سورس را نشان دهد.
2. `git add .` و `git commit` کنید.
3. به GitHub push کنید (از Android Studio: **Git → Push** یا از ترمینال).
4. روی GitHub بررسی کنید که فایل‌های `build/` و `local.properties` آپلود نشده‌اند.

---

## جمع‌بندی

در این جلسه اولین پروژهٔ Kotlin/JVM و اولین اپ Compose را ساختید، ساختار فایل‌های Gradle را شناختید و Git را با `.gitignore` صحیح راه‌اندازی کردید.

**جلسهٔ بعد:** `01-kotlin-fundamentals/session-04-kotlin-hello-world/` — اولین برنامه Kotlin
