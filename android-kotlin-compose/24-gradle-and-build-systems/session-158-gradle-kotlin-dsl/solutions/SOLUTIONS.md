# راه‌حل تمرین‌های جلسه ۱۵۸

## آسان

```kotlin
tasks.register("printAppInfo") {
    doLast { println("App: $appName") }
}
```

## متوسط

```kotlin
val versionName = providers.gradleProperty("appVersion").getOrElse("1.0")
defaultConfig { versionName = versionName }
```

## سخت

```kotlin
tasks.register("customTask", Copy::class) {
    from("src")
    into("build/output")
}
tasks.named("assemble") { dependsOn("customTask") }
```
