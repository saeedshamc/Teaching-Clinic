# راه‌حل تمرین‌های جلسهٔ ۱۷۴

## آسان
```bash
./gradlew :app:bundleRelease
# → app/build/outputs/bundle/release/app-release.aab
```

## متوسط
```kotlin
// versionCode از git commit count
val gitCommitCount = "git rev-list --count HEAD".execute().text.trim().toInt()
defaultConfig { versionCode = gitCommitCount }
```
یا `versionCode = (System.currentTimeMillis() / 1000).toInt()` برای هر build یکتا.

## سخت
- `fastlane/Fastfile` با `supply` lane: `metadata_path: "fastlane/metadata/android"`
- یا `com.github.triplet.play:com.github.triplet.play.gradle.plugin` با `serviceAccountCredentials`
- Release notes در `app/src/main/play/release-notes/fa-IR/default.txt`
