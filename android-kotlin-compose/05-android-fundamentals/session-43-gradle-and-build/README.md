# جلسه ۴۳ — Gradle و Build

## اهداف یادگیری

- Gradle را بفهمید — taskها، pluginها و dependency management.
- `build.gradle.kts` و `settings.gradle.kts` را بخوانید.
- Version catalog (`libs.versions.toml`) را استفاده کنید.
- Build variants و flavors را بشناسید.
- Build cache و incremental build را درک کنید.

## پیش‌نیازها

- جلسهٔ ۴۲ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — Gradle چیست؟

Gradle یک build automation tool است که:

- dependencyها را دانلود و مدیریت می‌کند
- کد را کامپایل می‌کند
- resourceها را پردازش می‌کند
- APK/AAB می‌سازد
- testها را اجرا می‌کند

### Taskها

هر build چندین task دارد:

```
./gradlew assembleDebug    # build debug APK
./gradlew assembleRelease  # build release APK
./gradlew test             # run unit tests
./gradlew lint             # run lint checks
./gradlew clean            # clean build outputs
./gradlew dependencies     # show dependency tree
```

### Task dependencies

```
assembleDebug
  └── compileDebugKotlin
        └── compileDebugJavaWithJavac
  └── processDebugResources
  └── packageDebug
```

---

## بخش 2 — ساختار فایل‌های Gradle

### settings.gradle.kts

```kotlin
pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}
rootProject.name = "MyApp"
include(":app")
```

- `pluginManagement` — plugin repositoryها
- `dependencyResolutionManagement` — dependency repositoryها
- `include` — moduleها را تعریف می‌کند

### build.gradle.kts (root)

```kotlin
plugins {
    alias(libs.plugins.android.application) apply false
    alias(libs.plugins.kotlin.android) apply false
    alias(libs.plugins.kotlin.compose) apply false
}
```

فقط plugin versionها را تعریف می‌کند — `apply false` یعنی plugin فقط برای moduleها در دسترس است.

### app/build.gradle.kts

```kotlin
plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
}

android {
    namespace = "com.example.myapp"
    compileSdk = 35
    defaultConfig {
        applicationId = "com.example.myapp"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"
    }
    buildFeatures { compose = true }
}

dependencies {
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.material3)
}
```

---

## بخش ۳ — Version Catalog

`gradle/libs.versions.toml`:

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

### استفاده

```kotlin
// plugin
alias(libs.plugins.android.application)

// library
dependencies {
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)
}
```

مزیت: یک جای واحد برای versionها — update آسان، بدون conflict.

---

## بخش ۴ — Build Types و Flavors

### Build Types

```kotlin
buildTypes {
    debug {
        isMinifyEnabled = false
        applicationIdSuffix = ".debug"
    }
    release {
        isMinifyEnabled = true
        proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
    }
}
```

### Product Flavors

```kotlin
flavorDimensions += "environment"
productFlavors {
    create("dev") {
        dimension = "environment"
        applicationIdSuffix = ".dev"
        versionNameSuffix = "-dev"
    }
    create("prod") {
        dimension = "environment"
    }
}
```

### Build Variants

هر ترکیب buildType + flavor یک variant است:

```
debugDev, debugProd, releaseDev, releaseProd
```

---

## بخش ۵ — Dependency Configurations

```kotlin
dependencies {
    // compile-time only — در APK نمی‌آید
    compileOnly(libs.some.library)

    // runtime only — در APK می‌آید ولی در compile نیست
    runtimeOnly(libs.some.library)

    // implementation — هم compile هم runtime
    implementation(libs.androidx.compose.ui)

    // api — برای library modules
    api(libs.some.library)

    // test
    testImplementation(libs.junit)
    androidTestImplementation(libs.androidx.test.espresso)
}
```

---

## بخش ۶ — gradle.properties

```properties
# JVM memory
org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8

# AndroidX
android.useAndroidX=true

# Kotlin code style
kotlin.code.style=official

# Non-transitive R class
android.nonTransitiveRClass=true

# Build cache
org.gradle.caching=true
org.gradle.parallel=true
```

---

## بخش ۷ — Build Cache و Incremental Build

Gradle تغییرات را track می‌کند و فقط taskهای لازم را دوباره اجرا می‌کند:

```
# build — همه چیز build می‌شود
./gradlew assembleDebug

# تغییر یک فایل Kotlin — فقط compileDebugKotlin دوباره اجرا می‌شود
./gradlew assembleDebug
```

`org.gradle.caching=true` — task outputs را cache می‌کند.

---

## بخش ۸ — Common Gradle Commands

```bash
./gradlew assembleDebug        # build debug APK
./gradlew assembleRelease      # build release APK
./gradlew installDebug         # install on device
./gradlew test                 # unit tests
./gradlew connectedAndroidTest # instrumented tests
./gradlew lint                 # lint checks
./gradlew dependencies         # dependency tree
./gradlew clean                # clean
./gradlew --refresh-dependencies # force refresh deps
```

---

## بخش ۹ — Common Mistakes

| اشتباه | درست |
|---|---|
| version hardcoded در چند جا | version catalog استفاده کنید |
| `implementation` برای همه‌چیز | `api` فقط برای library modules |
| فراموش کردن `buildFeatures { compose = true }` | برای Compose لازم است |
| `compileSdk` قدیمی | آخرین stable (35) استفاده کنید |
| `minSdk` خیلی پایین | حداقل 24 برای Compose |
| dependency version conflict | `gradle/libs.versions.toml` را بررسی کنید |

---

## جمع‌بندی

در این جلسه Gradle، taskها، version catalog، build types، flavors و dependency configurations را یاد گرفتید.

**جلسهٔ بعد:** `05-android-fundamentals/session-44-process-and-task-model/` — Process و Task Model
