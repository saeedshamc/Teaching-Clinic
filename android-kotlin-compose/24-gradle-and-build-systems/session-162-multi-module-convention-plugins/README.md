# جلسهٔ ۱۶۲ — پروژهٔ چندماژولی و Convention Plugins

## اهداف یادگیری
- تقسیم اپ به چند ماژول Gradle (`:app`, `:core`, `:feature`)
- ساخت Convention Plugin با `buildSrc` برای حذف تکرار کانفیگ
- وابستگی‌های ماژول‌ها با `implementation(project(...))`
- مزایای incremental build و-team isolation

## پیش‌نیازها
- جلسهٔ ۱۵۸ (Gradle Kotlin DSL)
- جلسهٔ ۱۵۹ (Version Catalogs)

## مدت پیشنهادی: ۹۰ دقیقه

## مبحث ۱ — چرا ماژولار؟

```text
app/               ← فقط wiring: Application, MainActivity, navigation
core/common/       ← ابزارها و مدل‌های مشترک
feature/home/      ← یک فیچر کامل (UI + منطق)
feature/settings/  ← فیچر دیگر
```

مزایا:
- build موازی و incremental — تغییر در یک فیچر فقط همان را rebuild می‌کند
- مرزهای وابستگی enforce می‌شوند — `core` نمی‌تواند به `feature` وابسته باشد
- تیم‌ها روی ماژول‌های جدا کار می‌کنند

## مبحث ۲ — settings.gradle.kts

```kotlin
include(":app", ":core:common", ":feature:home")
```

هر include یک پروژهٔ Gradle می‌سازد؛ مسیر روی دیسک با `:` جدا می‌شود (`core/common/`).

## مبحث ۳ — Convention Plugins با buildSrc

`buildSrc/` یک پروژهٔ Gradle تو در توست که خودکار قبل از بقیه build می‌شود و پلاگین‌های precompiled را در دسترس همه می‌گذارد:

```text
buildSrc/
├── build.gradle.kts          ← kotlin-dsl + AGP/KGP روی classpath
└── src/main/kotlin/
    ├── android-application-convention.gradle.kts
    ├── android-library-convention.gradle.kts
    └── kotlin-convention.gradle.kts
```

```kotlin
// android-library-convention.gradle.kts
plugins {
    id("com.android.library")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}
android {
    compileSdk = 35
    defaultConfig { minSdk = 24 }
    compileOptions { /* Java 17 */ }
    buildFeatures { compose = true }
}
dependencies {
    implementation(platform("androidx.compose:compose-bom:2024.12.01"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.material3:material3")
}
```

حالا هر ماژول فقط یک خط دارد:

```kotlin
// feature/home/build.gradle.kts
plugins { id("android-library-convention") }
android { namespace = "com.example.feature.home" }
```

**نکته:** در buildSrc از version catalog اصلی (`libs.*`) استفاده نمی‌شود چون buildSrc پروژهٔ جداست — نسخه‌ها را در `buildSrc/build.gradle.kts` pin کنید یا کاتالوگ را جداگانه به آن بدهید.

## مبحث ۴ — وابستگی بین ماژول‌ها

```kotlin
// app/build.gradle.kts (داخل convention یا مستقیم)
dependencies {
    implementation(project(":core:common"))
    implementation(project(":feature:home"))
}
```

- `implementation(project(...))` = وابستگی کامپایل+رانتایم ماژول دیگر
- جهت وابستگی را یک‌طرفه نگه دارید: `app → feature → core`

## مبحث ۵ — namespace در برابر applicationId

- `namespace` = پکیج R/Kotlin classes — در هر ماژول یکتا
- `applicationId` = فقط در `:app` و فقط یک‌بار تعریف می‌شود

## اشتباهات رایج
- اعمال نسخه‌دار plugin در root `build.gradle.kts` وقتی buildSrc همان plugin را روی classpath دارد → خطای «already on the classpath»
- چرخهٔ وابستگی (`:a` به `:b` و برعکس)
- `api` به‌جای `implementation` برای project deps → نشت API داخلی به مصرف‌کننده‌ها

## جمع‌بندی

در `project/solution` یک اپ سه‌ماژولی با سه convention plugin ساخته شده که `assembleDebug` موفق است.

**جلسهٔ بعدی:** session-163 — پروژهٔ نهایی Gradle و Build Systems
