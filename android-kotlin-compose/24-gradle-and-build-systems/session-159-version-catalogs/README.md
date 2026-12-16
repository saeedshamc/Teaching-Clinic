# جلسه ۱۵۹ — Version Catalog

## اهداف یادگیری

- `gradle/libs.versions.toml` برای مرکزی‌سازی versions.
- `[versions]` برای version numbers.
- `[libraries]` برای dependency definitions.
- `[plugins]` برای plugin versions.
- `[bundles]` برای گروه‌بندی.
- `version.ref` برای reuse.
- Compose BOM برای مدیریت نسخه.

## پیش‌نیازها

- جلسهٔ ۱۵۸ (Gradle Kotlin DSL).

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — مشکل

بدون catalog، هر `build.gradle.kts` versionهای خودش را دارد — duplicate و inconsistency.

---

## بخش ۲ — Structure

```toml
[versions]
agp = "8.7.3"
kotlin = "2.0.21"
compose-bom = "2024.12.01"

[libraries]
androidx-core-ktx = { group = "androidx.core", name = "core-ktx", version.ref = "core-ktx" }
androidx-compose-bom = { group = "androidx.compose", name = "compose-bom", version.ref = "compose-bom" }
androidx-compose-ui = { group = "androidx.compose.ui", name = "ui" }

[plugins]
android-application = { id = "com.android.application", version.ref = "agp" }
kotlin-android = { id = "org.jetbrains.kotlin.android", version.ref = "kotlin" }
```

---

## بخش 3 — version.ref

```toml
[versions]
core-ktx = "1.15.0"

[libraries]
androidx-core-ktx = { group = "androidx.core", name = "core-ktx", version.ref = "core-ktx" }
```

`version.ref` به `[versions]` اشاره می‌کند — یک‌بار تعریف، چندبار استفاده.

---

## بخش 4 — Bundles

```toml
[bundles]
compose = ["androidx-compose-ui", "androidx-compose-ui-graphics", "androidx-compose-material3"]
```

```kotlin
dependencies {
    implementation(libs.bundles.compose)
}
```

---

## بخش 5 — Compose BOM

```toml
[libraries]
androidx-compose-bom = { group = "androidx.compose", name = "compose-bom", version.ref = "compose-bom" }
androidx-compose-ui = { group = "androidx.compose.ui", name = "ui" }  # no version
```

```kotlin
dependencies {
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)  # version from BOM
}
```

BOM نسخهٔ همهٔ Compose libraries را یکجا مدیریت می‌کند.

---

## بخش 6 — Common Mistakes

| اشتباه | درست |
|---|---|
| version hardcode در dependency | `version.ref` استفاده کنید |
| duplicate versions | `[versions]` مرکزی |
| بدون BOM برای Compose | `compose-bom` استفاده کنید |
| plugin بدون version | `[plugins]` با `version.ref` |
| catalog در module جدا | یک `libs.versions.toml` در root |

---

## جمع‌بندی

در این جلسه Version Catalog را یاد گرفتید.

**جلسهٔ بعد:** `24-gradle-and-build-systems/session-160-ksp-and-kapt-legacy/` — KSP و kapt قدیمی
