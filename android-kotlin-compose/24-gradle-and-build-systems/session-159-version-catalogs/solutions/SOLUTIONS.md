# راه‌حل تمرین‌های جلسه ۱۵۹

## آسان

```toml
[versions]
compose-bom = "2024.12.01"

[libraries]
androidx-compose-bom = { group = "androidx.compose", name = "compose-bom", version.ref = "compose-bom" }
```

## متوسط

```toml
[libraries]
androidx-core-ktx = { group = "androidx.core", name = "core-ktx", version.ref = "core-ktx" }

[plugins]
android-application = { id = "com.android.application", version.ref = "agp" }
```

## سخت

```toml
[bundles]
compose = ["androidx-compose-ui", "androidx-compose-material3"]

# usage: implementation(libs.bundles.compose)
```
