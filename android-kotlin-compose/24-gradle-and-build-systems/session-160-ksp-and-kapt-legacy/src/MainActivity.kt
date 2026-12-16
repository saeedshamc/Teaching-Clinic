# KSP vs kapt — migration guide

## Why KSP?

| | kapt | KSP |
|---|---|---|
| Speed | Slower (generates Java stubs) | Faster (direct Kotlin analysis) |
| Incremental | Limited | Full support |
| Kotlin features | Some unsupported | Full Kotlin support |
| Memory | High | Lower |

## Migration steps

1. Replace plugin:
   - OLD: `alias(libs.plugins.kapt)`
   - NEW: `alias(libs.plugins.ksp)`

2. Replace dependencies:
   - OLD: `kapt(libs.room.compiler)`
   - NEW: `ksp(libs.room.compiler)`

3. For Hilt:
   - OLD: `kapt(libs.hilt.compiler)`
   - NEW: `ksp(libs.hilt.compiler)`

4. Remove `kotlin-kapt` plugin if no longer needed.

## Example build.gradle.kts

```kotlin
plugins {
    alias(libs.plugins.ksp)  // NOT kapt
}

dependencies {
    implementation(libs.room.runtime)
    ksp(libs.room.compiler)  // NOT kapt
}
```

## When to still use kapt?

Almost never — KSP supports all major libraries (Room, Hilt, Moshi, Retrofit). Only use kapt for libraries that haven't migrated to KSP yet.
