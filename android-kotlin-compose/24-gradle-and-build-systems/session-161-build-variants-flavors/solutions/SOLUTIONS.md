# راه‌حل تمرین‌های جلسهٔ ۱۶۱

## آسان
```kotlin
create("beta") {
    dimension = "tier"
    applicationIdSuffix = ".beta"
    buildConfigField("boolean", "BETA", "true")
}
```

## متوسط
- پوشهٔ `app/src/free/java/.../Greeting.kt` و `app/src/paid/java/.../Greeting.kt` — هر کدام `@Composable fun Greeting() { Text(...) }` با متن متفاوت؛ در `MainActivity` فقط یک `Greeting()` صدا زده می‌شود و variant درست همان را کامپایل می‌کند.
- `./gradlew :app:assemblePaidRelease` → APK/AAB در `app/build/outputs/bundle/paidRelease/`

## سخت
```kotlin
flavorDimensions += listOf("tier", "region")
productFlavors {
    create("free") { dimension = "tier" }
    create("paid") { dimension = "tier" }
    create("iran") { dimension = "region"; applicationIdSuffix = ".iran" }
    create("global") { dimension = "region"; applicationIdSuffix = ".global" }
}
```
۸ variant: freeIranDebug, freeIranRelease, freeGlobalDebug, ... — هر ترکیب tier×region×buildType.
