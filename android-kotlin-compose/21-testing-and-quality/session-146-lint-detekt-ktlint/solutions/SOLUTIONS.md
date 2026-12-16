# راه‌حل تمرین‌های جلسه ۱۴۶

## آسان

```bash
./gradlew lint
./gradlew detekt
```

## متوسط

```kotlin
// app/build.gradle.kts
detekt {
    config.setFrom(rootProject.file("detekt.yml"))
    buildUponDefaultConfig = true
}
```

`.editorconfig`:

```ini
[*.{kt,kts}]
indent_style = space
indent_size = 4
max_line_length = 120
```

## سخت

```bash
./gradlew detektBaseline
# سپس detekt.yml را با baseline تنظیم کنید
```
