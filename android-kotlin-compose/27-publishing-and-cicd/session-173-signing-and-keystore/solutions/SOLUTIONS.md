# راه‌حل تمرین‌های جلسهٔ ۱۷۳

## آسان
```bash
keytool -genkey -v -keystore test.keystore -alias test -keyalg RSA -keysize 2048 -validity 3650
keytool -list -v -keystore test.keystore -alias test
```
خروجی شامل SHA256 fingerprint است.

## متوسط
```kotlin
signingConfigs {
    create("release") {
        if (localProp("storeFile").isNotEmpty()) {
            storeFile = file(localProp("storeFile"))
            storePassword = localProp("storePassword")
            keyAlias = localProp("keyAlias")
            keyPassword = localProp("keyPassword")
        }
    }
}
// اگر storeFile خالی → signingConfig بی‌اثر می‌ماند و debug key استفاده می‌شود
```
```proguard
-keep class com.example.clinic.model.** { *; }
-keepclassmembers class kotlinx.serialization.** { *; }
```

## سخت
```kotlin
tasks.register("verifyReleaseSigning") {
    doLast {
        val required = listOf("storeFile","storePassword","keyAlias","keyPassword")
        val missing = required.filter { localProp(it).isBlank() }
        require(missing.isEmpty()) { "Missing signing props: $missing" }
    }
}
tasks.matching { it.name == "bundleRelease" }.configureEach {
    dependsOn("verifyReleaseSigning")
}
```
برای CI: `storeFile = File(System.getenv("RUNNER_TEMP"), "release.keystore")` + decode base64.
