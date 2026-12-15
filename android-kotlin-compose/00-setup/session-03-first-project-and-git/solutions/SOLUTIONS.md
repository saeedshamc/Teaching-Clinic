# راه‌حل تمرین‌های جلسه ۳

## آسان

### ۱ و ۲
مراحل ساخت پروژه در README آمده. برای Compose، `Empty Activity` را انتخاب کنید، language = Kotlin، Jetpack Compose = Yes. روی emulator اجرا کنید تا `Hello Android!` را ببینید.

### ۳. gitignore
فایل `.gitignore` را طبق README بسازید. `git status` نباید `local.properties` یا `app/build/` را نشان دهد.

## متوسط

### ۴. خواندن کد
در `app/build.gradle.kts` معمولاً:
```kotlin
compileSdk = 35
minSdk = 24
targetSdk = 35
```
(مقادیر ممکن است بسته به نسخهٔ Android Studio متفاوت باشد)

### ۵. Version Catalog
در `libs.versions.toml` مثال:
```toml
[versions]
agp = "8.x.x"
kotlin = "2.x.x"
composeBom = "2025.xx.xx"

[libraries]
androidx-compose-material3 = { group = "androidx.compose.material3", name = "material3" }
androidx-compose-ui = { group = "androidx.compose.ui", name = "ui" }
```

## سخت

### ۶. ماژولار
در `settings.gradle.kts`:
```kotlin
include(":app")
include(":core")
```
و در ریشه پوشهٔ `core/` با `build.gradle.kts` و `src/main/java/...` بسازید. فعلاً خالی است.

### ۷. Gitignore پیشرفته
```gitignore
google-services.json
!google-services.json.example
```
فایل واقعی commit نمی‌شود ولی template کامیت می‌شود.
