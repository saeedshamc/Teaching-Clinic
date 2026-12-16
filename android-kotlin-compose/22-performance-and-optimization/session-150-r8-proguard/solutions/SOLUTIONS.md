# راه‌حل تمرین‌های جلسه ۱۵۰

## آسان

```kotlin
release {
    isMinifyEnabled = true
    isShrinkResources = true
    proguardFiles(
        getDefaultProguardFile("proguard-android-optimize.txt"),
        "proguard-rules.pro"
    )
}
```

## متوسط

```proguard
-keep class com.example.template.PatientModel { *; }
-keepattributes *Annotation*, Signature
```

## سخت

برای Crashlytics deobfuscation، `mapping.txt` را upload کنید.
