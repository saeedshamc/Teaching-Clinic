# جلسه ۹۸ — Modularization

## اهداف یادگیری

- چرا modularization مهم است — build times، team collaboration، reusability.
- Gradle modules برای clean architecture.
- Feature modules vs layer modules.
- Module dependencies و build configuration.

## پیش‌نیازها

- جلسهٔ ۹۷ کامل شده باشد.
- Clean Architecture را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Modularization؟

### Benefits

| Benefit | Explanation |
|---|---|
| Faster builds | فقط modules تغییر یافته build می‌شوند |
| Team collaboration | Teams روی modules مختلف کار می‌کنند |
| Reusability | Modules بین projects share می‌شوند |
| Testability | Modules را جداگانه test می‌کنید |
| Clear boundaries | Dependencies explicit هستند |

---

## بخش ۲ — Module Types

### Layer Modules

```
:domain — models, use cases, repository interfaces
:data — repository implementations, data sources
:presentation — UI, ViewModels (یا per feature)
```

### Feature Modules

```
:feature:patients — patient feature (UI + ViewModel)
:feature:appointments — appointment feature
:feature:settings — settings feature
```

### Core Modules

```
:core — shared utilities, extensions, constants
:core:ui — shared UI components
:core:network — network layer
:core:database — database layer
```

---

## بخش ۳ — Project Structure

```
app/
├── settings.gradle.kts
├── build.gradle.kts
├── app/                    # :app module
├── domain/                 # :domain module
├── data/                   # :data module
├── core/                   # :core module
└── feature/
    ├── patients/           # :feature:patients
    └── appointments/       # :feature:appointments
```

### settings.gradle.kts

```kotlin
rootProject.name = "ClinicApp"
include(":app")
include(":domain")
include(":data")
include(":core")
include(":feature:patients")
include(":feature:appointments")
```

---

## بخش ۴ — Module Dependencies

### app/build.gradle.kts

```kotlin
dependencies {
    implementation(project(":domain"))
    implementation(project(":data"))
    implementation(project(":core"))
    implementation(project(":feature:patients"))
    implementation(project(":feature:appointments"))
}
```

### domain/build.gradle.kts

```kotlin
plugins {
    kotlin("jvm")  // pure Kotlin, no Android
}
```

### data/build.gradle.kts

```kotlin
plugins {
    alias(libs.plugins.android.library)
    alias(libs.plugins.kotlin.android)
}

dependencies {
    implementation(project(":domain"))
}
```

### feature/patients/build.gradle.kts

```kotlin
plugins {
    alias(libs.plugins.android.library)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
}

dependencies {
    implementation(project(":domain"))
    implementation(project(":core"))
}
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| circular dependencies | dependency graph را check کنید |
| too many modules | start small، gradually modularize |
| forget `api` vs `implementation` | `api` برای exposed types |
| heavy modules | split by feature یا layer |
| forget version catalog | `libs.versions.toml` برای shared deps |

---

## جمع‌بندی

در این جلسه modularization، module types، project structure و module dependencies را یاد گرفتید.

**جلسهٔ بعد:** `13-architecture/session-99-full-architecture-project/` — پروژه معماری کامل
