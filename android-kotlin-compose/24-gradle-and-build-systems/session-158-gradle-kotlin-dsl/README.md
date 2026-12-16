# جلسه ۱۵۸ — Gradle Kotlin DSL

## اهداف یادگیری

- Kotlin DSL در برابر Groovy DSL.
- Type-safe accessors از version catalog.
- `tasks.register` برای custom tasks.
- `providers` برای lazy evaluation.
- `extra` properties.
- Task dependencies و lifecycle.

## پیش‌نیازها

- آشنایی با Gradle basics.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Kotlin DSL؟

| Groovy | Kotlin DSL |
|---|---|
| Dynamic | Type-safe |
| `compileSdk 35` | `compileSdk = 35` |
| Runtime errors | Compile-time errors |
| No autocomplete | Full IDE support |

---

## بخش ۲ — plugins block

```kotlin
plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
}
```

`alias` به version catalog وصل است — type-safe.

---

## بخش 3 — android block

```kotlin
android {
    namespace = "com.example.template"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.example.template"
        minSdk = 24
        targetSdk = 35
    }
}
```

`=` به‌جای `:` — Kotlin syntax.

---

## بخش 4 — Custom Tasks

```kotlin
val appName = "TemplateApp"

tasks.register("printAppInfo") {
    doLast {
        println("App: $appName")
    }
}
```

اجرای task:

```bash
./gradlew :app:printAppInfo
```

---

## بخش 5 — providers

```kotlin
val versionName = providers.gradleProperty("appVersion")
    .getOrElse("1.0")

defaultConfig {
    versionName = versionName
}
```

`providers` lazy است — فقط وقتی لازم باشد evaluate می‌شود.

---

## بخش 6 — Task Dependencies

```kotlin
tasks.named("preBuild") {
    doFirst {
        println("Building...")
    }
}
```

یا:

```kotlin
tasks.register("customTask", Copy::class) {
    from("src")
    into("build/output")
}
tasks.named("assemble") {
    dependsOn("customTask")
}
```

---

## بخش 7 — Common Mistakes

| اشتباه | درست |
|---|---|
| Groovy syntax در kts | `=` به‌جای `:` |
| `plugins { id 'x' }` | `alias(libs.plugins.x)` |
| eager task creation | `tasks.register` lazy |
| `afterEvaluate` | `providers` استفاده کنید |
| string concatenation | Kotlin string templates |

---

## جمع‌بندی

در این جلسه Gradle Kotlin DSL و custom tasks را یاد گرفتید.

**جلسهٔ بعد:** `24-gradle-and-build-systems/session-159-version-catalogs/` — Version Catalog
