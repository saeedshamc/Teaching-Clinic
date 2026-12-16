# راه‌حل تمرین‌های جلسهٔ ۱۶۳

## آسان
- `core/ui` ماژول library با `android-library-convention`؛ composable `ClinicTheme` در آن.
- خواندن version:
```kotlin
def versionProps = java.util.Properties().apply {
    rootProject.file("version.properties").inputStream().use { load(it) }
}
versionName = versionProps.getProperty("versionName")
```

## متوسط
```kotlin
tasks.register("verifyRelease") {
    doLast {
        val required = listOf("storeFile", "storePassword", "keyAlias", "keyPassword")
        val missing = required.filter { localProperties[it].isNullOrBlank() }
        require(missing.isEmpty()) { "Missing keys in local.properties: $missing" }
    }
}
afterEvaluate { tasks.matching { it.name == "assemblePaidRelease" }.configureEach {
    dependsOn("verifyRelease")
} }
```

## سخت
- `includeBuild("build-logic")` در settings.gradle.kts + انتقال convention pluginها به آن؛ buildSrc حذف می‌شود.
- GitHub Actions: `actions/setup-java@v4` (temurin 17) + `gradle/actions/setup-gradle@v4` + سه step برای assemble/test/lint. فایل `google-services.json` و keystore به‌صورت secretsinject می‌شوند.
