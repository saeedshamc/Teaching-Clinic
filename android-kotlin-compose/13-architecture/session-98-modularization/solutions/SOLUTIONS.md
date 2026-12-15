# راه‌حل تمرین‌های جلسه ۹۸

## آسان

```kotlin
// settings.gradle.kts
rootProject.name = "MyApp"
include(":app")
include(":domain")
include(":data")
include(":core")
```

```kotlin
// app/build.gradle.kts
dependencies {
    implementation(project(":domain"))
    implementation(project(":data"))
    implementation(project(":core"))
}
```

## متوسط

```kotlin
// domain/build.gradle.kts — pure Kotlin, no Android
plugins {
    kotlin("jvm")
}
```

```kotlin
// data/build.gradle.kts
plugins {
    alias(libs.plugins.android.library)
    alias(libs.plugins.kotlin.android)
}
```

## سخت

```kotlin
// feature/patients/build.gradle.kts
dependencies {
    implementation(project(":domain"))
    implementation(project(":core"))
}
```
