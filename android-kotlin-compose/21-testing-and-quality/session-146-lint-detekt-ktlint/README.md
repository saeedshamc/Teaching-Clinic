# جلسه ۱۴۶ — Lint، Detekt و ktlint

## اهداف یادگیری

- Android Lint برای static analysis.
- Detekt برای Kotlin-specific rules.
- ktlint برای code formatting.
- `.editorconfig` برای تنظیمات مشترک.
- `detekt.yml` برای configuration.
- Baseline برای کد legacy.

## پیش‌نیازها

- آشنایی با Gradle.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — سه ابزار

| ابزار | تمرکز | اجرا |
|---|---|---|
| Android Lint | Android-specific | `./gradlew lint` |
| Detekt | Kotlin code quality | `./gradlew detekt` |
| ktlint | Formatting | `./gradlew ktlintCheck` |

---

## بخش ۲ — Android Lint

```bash
./gradlew lint
```

گزارش در `app/build/reports/lint-results.html` — شامل:

- Accessibility
- Performance
- Security
- Correctness
- Usability

---

## بخش ۳ — Detekt Setup

```toml
detekt = "1.23.7"
detekt-gradle-plugin = { group = "io.gitlab.arturbosch.detekt", name = "detekt-gradle-plugin", version.ref = "detekt" }
```

```kotlin
plugins {
    alias(libs.plugins.detekt)
}

detekt {
    config.setFrom(rootProject.file("detekt.yml"))
    buildUponDefaultConfig = true
}
```

---

## بخش ۴ — detekt.yml

```yaml
naming:
  FunctionNaming:
    active: true
    excludes: ['**/MainActivity.kt']
    functionPattern: '[a-z][a-zA-Z0-9]*'

style:
  MaxLineLength:
    active: true
    maxLineLength: 120

complexity:
  LongMethod:
    active: true
    threshold: 60
```

> `excludes: ['**/MainActivity.kt']` چون Compose convention برای `@Composable`ها PascalCase است و detekt نمی‌تواند annotation را تشخیص دهد.

---

## بخش ۵ — ktlint و .editorconfig

`.editorconfig`:

```ini
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true

[*.{kt,kts}]
indent_style = space
indent_size = 4
max_line_length = 120
```

ktlint از `.editorconfig` می‌خواند — IDE و CI یکسان می‌شوند.

---

## بخش ۶ — Baseline

برای کد legacy که نمی‌توانید همه را یکجا fix کنید:

```bash
./gradlew detektBaseline
```

این فایل `detekt-baseline.xml` می‌سازد — issueهای موجود نادیده گرفته می‌شوند، فقط issueهای جدید fail می‌شوند.

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| `detekt {}` داخل `android {}` | extension جداست — بیرون از android |
| بدون `detekt.yml` | config اختصاصی بسازید |
| `FunctionNaming` برای Compose | `excludes` یا naming convention |
| `lint` فقط در CI | در IDE هم اجرا کنید |
| baseline بدون review | baseline را دوره‌ای clean کنید |

---

## جمع‌بندی

در این جلسه Lint، Detekt و ktlint را یاد گرفتید.

**جلسهٔ بعد:** `21-testing-and-quality/session-147-tdd-workflow/` — TDD Workflow
