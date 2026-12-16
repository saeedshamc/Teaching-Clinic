# راه‌حل تمرین‌های جلسهٔ ۱۶۲

## آسان
- `core/ui/build.gradle.kts`: `plugins { id("android-library-convention") }` + `android { namespace = "com.example.core.ui" }`
- `settings.gradle.kts`: `include(":core:ui")` اضافه شود؛ `feature/home` به آن `implementation(project(":core:ui"))` بدهد.
- `kotlin-convention.gradle.kts` در buildSrc: `plugins { id("org.jetbrains.kotlin.jvm") }` + `kotlin { jvmToolchain(17) }`

## متوسط
- اگر کلاس utility فقط در بدنهٔ تابع استفاده می‌شود `implementation` کافی است؛ اگر در signature (پارامتر/return type) ظاهر می‌شود باید `api` باشد تا consumer compile شود.
```kotlin
// داخل convention plugin
tasks.register("printVersions") {
    doLast {
        subprojects.forEach { println("${it.path}: ${it.version}") }
    }
}
```

## سخت
- هر دو feature فقط به `core` وابسته‌اند؛ `app` هر دو را include می‌کند و NavHost بین آن‌ها navigate می‌کند.
- `includeBuild("build-logic")` در settings + ساختار `build-logic/` شبیه buildSrc — برای پلاگین‌های قابل‌استفاده در چند repo بهتر است چون buildSrc فقط همان build را پوشش می‌دهد.
