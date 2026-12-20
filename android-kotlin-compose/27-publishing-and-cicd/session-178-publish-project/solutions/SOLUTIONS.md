# راه‌حل تمرین‌های جلسهٔ ۱۷۸

## آسان
RELEASING.md با نقش‌ها: Developer (version bump + PR)، QA (internal test)، Release Manager (tag + promote)، DevOps (CI secrets).

## متوسط
`version.gradle.kts` در buildSrc:
```kotlin
// convention plugin که version.properties را می‌خواند و به android extension می‌دهد
```
Gradle Play Publisher:
```kotlin
id("com.github.triplet.play") version "3.12.1"
// app/build.gradle.kts
googlePlay {
    serviceAccountCredentials.set(file("service-account.json"))
    track.set("internal")
}
```

## سخت
- RC: `git checkout -b release/1.0.0-rc1` → tag `v1.0.0-rc1` → CI با `if: contains(github.ref, 'rc')` → internal track
- Hotfix: `git checkout -b hotfix/1.0.1 v1.0.0` → cherry-pick fix → tag `v1.0.1` → CI auto-release
