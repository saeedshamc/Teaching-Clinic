# راه‌حل تمرین‌های جلسهٔ ۱۷۷

## آسان
Firebase Console → App Distribution → Testers & Groups → Add group `qa-team` → Add testers by email.

## متوسط
```kotlin
// app/build.gradle.kts
tasks.register("distributeDebug") {
    dependsOn("appDistributionUploadDebug")
    doLast {
        // release notes از git log
    }
}
```
یا مستقیم:
```bash
./gradlew :app:appDistributionUploadDebug \
  --groups="qa-team" \
  --releaseNotes="$(git log -1 --pretty=%B)"
```

## سخت
- Fastlane:
```ruby
lane :distribute do
  gradle(task: "clean assembleRelease appDistributionUploadRelease")
end
```
با `firebase_app_id` و `firebase_service_credentials` در `Fastfile`/`Appfile`.
