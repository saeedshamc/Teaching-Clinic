# جلسهٔ ۱۷۰ — Kotlin Multiplatform: نمای کلی

## اهداف یادگیری
- KMP چیست و چه مشکلی حل می‌کند
- ساختار یک پروژهٔ KMP: `commonMain` + `androidMain` + `jvmMain` + ...
- `expect`/`actual` برای کد platform-specific
- Compose Multiplatform به‌عنوان UI مشترک

## پیش‌نیازها
- Kotlin fundamentals و coroutines
- آشنایی با Gradle modules

## مدت پیشنهادی: ۹۰ دقیقه

## مبحث ۱ — مشکل

منطق business (مدل‌ها، repository، validation، networking) در همهٔ پلتفرم‌ها یکسان است ولی قبلاً باید ۲-۳ بار در Swift/Kotlin/JS نوشته می‌شد.

KMP: **یک codebase Kotlin** برای Android + iOS + Desktop + Web.

## مبحث ۲ — ساختار پروژه

```text
shared/                  ← ماژول KMP
├── src/
│   ├── commonMain/      ← کد مشترک همهٔ پلتفرم‌ها
│   ├── androidMain/     ← فقط Android (actual)
│   ├── jvmMain/         ← Desktop/Server JVM
│   ├── iosMain/         ← iOS (نیازمند Mac)
│   └── commonTest/      ← تست‌های مشترک
androidApp/              ← اپ Android (فقط UI/shell)
desktopApp/              ← اپ Desktop JVM
```

## مبحث ۳ — expect/actual

وقتی بخشی از API بین پلتفرم‌ها فرق می‌کند:

```kotlin
// commonMain
expect fun platformName(): String

@Composable
fun SharedGreeting() {
    Text("Hello from ${platformName()}")
}
```

```kotlin
// androidMain
actual fun platformName(): String = "Android"

// jvmMain
actual fun platformName(): String = "Desktop JVM"
```

- `expect` در common: «این تابع وجود دارد»
- `actual` در هر platform: پیاده‌سازی واقعی

## مبحث ۴ — build.gradle.kts ماژول shared

```kotlin
kotlin {
    androidTarget()
    jvm()          // Desktop — روی هر OS قابل build
    // iosX64(), iosArm64(), iosSimulatorArm64()  // فقط روی Mac

    sourceSets {
        commonMain.dependencies {
            implementation(compose.runtime)
            implementation(compose.material3)
        }
        commonTest.dependencies { implementation(kotlin("test")) }
    }
}
```

## مبحث ۵ — چه چیزی share می‌شود و چه چیزی نه؟

| Share می‌شود ✅ | Share نمی‌شود ❌ |
|---|---|
| business logic | Activity/Fragment lifecycle |
| ViewModel + StateFlow | navigation framework-specific |
| repository + data layer | permission requests |
| Compose UI (با CMP) | platform APIs (camera, sensors) |
| model/DTO | push notification handling |

## مبحث ۶ — محدودیت‌ها (صادقانه)

- iOS target فقط روی macOS build می‌شود
- بعضی libraryهای Android (Room، DataStore) در common نیستند — نیازمند KMP-ready alternatives یا expect/actual
- Compose Multiplatform هنوز برای iOS در حال بالغ شدن است
- برای اپ Android-only خالص، KMP overhead اضافه دارد — فقط وقتی واقعاً multiplatform می‌خواهید

## جمع‌بندی

`project/solution` یک ماژول `shared` با expect/actual + یک composable مشترک + تست common دارد. `jvmTest` موفق و `androidApp` assemble شد.

**جلسهٔ بعدی:** session-171 — Compose Multiplatform عمیق‌تر
