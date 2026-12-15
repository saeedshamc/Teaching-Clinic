# راه‌حل تمرین‌های جلسه ۴۳

## آسان

```bash
./gradlew tasks
./gradlew dependencies
```

## متوسط

```kotlin
flavorDimensions += "env"
productFlavors {
    create("dev") { dimension = "env" }
    create("prod") { dimension = "env" }
}
```

```kotlin
buildTypes {
    debug { applicationIdSuffix = ".debug" }
}
```

```kotlin
buildFeatures { buildConfig = true }
```

## سخت

- variantها: `assembleDevDebug`, `assembleProdRelease`
- Groovy: `apply plugin: 'com.android.application'`
