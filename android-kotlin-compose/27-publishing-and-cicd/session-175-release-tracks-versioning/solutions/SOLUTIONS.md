# راه‌حل تمرین‌های جلسهٔ ۱۷۵

## آسان
```kotlin
// در build.gradle.kts
def gitCommitCount = "git rev-list --count HEAD".execute().text.trim().toInt()
defaultConfig { versionCode = gitCommitCount }
```
`versionName = "1.0.0"` + `CHANGELOG.md` با `## [1.0.0] - 2026-12-20`.

## متوسط
```kotlin
val versionProps = Properties().apply {
    rootProject.file("version.properties").inputStream().use { load(it) }
}
defaultConfig {
    versionCode = versionProps.getProperty("versionCode").toInt()
    versionName = versionProps.getProperty("versionName")
}
tasks.register("bumpVersion") {
    doLast {
        // versionCode+1, versionName patch+1
    }
}
```

## سخت
`version-bump.gradle.kts` در buildSrc:
```kotlin
// می‌تواند version.properties را بخواند/بنویسد و commit کند
```
CI: `on: push: paths: ['version.properties']` → build release.
