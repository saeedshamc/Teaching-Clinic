# راه‌حل تمرین‌های جلسه ۱۵۶

## آسان

`local.properties.example`:

```properties
API_KEY=your-key-here
API_BASE_URL=https://api.example.com
```

```kotlin
buildConfigField("String", "API_KEY", "\"${localProps.getProperty("API_KEY", "dev")}\"")
```

## متوسط

```kotlin
release {
    isMinifyEnabled = true
    proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
}
```

## سخت

برای CI:

```kotlin
buildConfigField("String", "API_KEY", "\"${System.getenv("API_KEY") ?: "dev"}\"")
```
