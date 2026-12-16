# جلسه ۱۵۶ — Obfuscation و مدیریت Secrets

## اهداف یادگیری

- چرا secrets را در source نگذارید.
- `local.properties` و `*.example` templates.
- `buildConfigField` برای inject کردن secrets.
- `BuildConfig` برای دسترسی در کد.
- R8 obfuscation برای release.
- CI secrets از environment variables.

## پیش‌نیازها

- جلسهٔ ۱۵۰ (R8) و ۱۵۵ (secure coding).

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — مشکل Secrets

```kotlin
// BAD — committed to git
val API_KEY = "sk-abc123..."
```

هر کسی که repo را ببیند secret را می‌دزدد — حتی بعد از حذف، در git history می‌ماند.

---

## بخش ۲ — local.properties

`local.properties` قبلاً برای `sdk.dir` استفاده می‌شود و gitignored است — برای secrets هم مناسب است.

`local.properties.example` (commit می‌شود):

```properties
API_KEY=your-api-key-here
API_BASE_URL=https://api.example.com
```

`local.properties` (gitignored):

```properties
API_KEY=real-secret-key
API_BASE_URL=https://api.example.com
```

---

## بخش ۳ — buildConfigField

```kotlin
import java.util.Properties

// app/build.gradle.kts
defaultConfig {
    val localProps = Properties().apply {
        val f = rootProject.file("local.properties")
        if (f.exists()) f.inputStream().use { load(it) }
    }
    buildConfigField(
        "String", "API_KEY",
        "\"${localProps.getProperty("API_KEY", "dev-key")}\""
    )
}

buildFeatures {
    buildConfig = true
}
```

سپس در Kotlin:

```kotlin
val apiKey = BuildConfig.API_KEY
```

---

## بخش ۴ — CI Secrets

```kotlin
buildConfigField(
    "String", "API_KEY",
    "\"${System.getenv("API_KEY") ?: "dev-key"}\""
)
```

در GitHub Actions:

```yaml
env:
  API_KEY: ${{ secrets.API_KEY }}
```

---

## بخش ۵ — Obfuscation

`isMinifyEnabled = true` در release — R8 نام classها را تغییر می‌دهد و code را کوچک می‌کند.

> حتی با obfuscation، secret در `BuildConfig` هنوز قابل استخراج است — obfuscation برای reverse engineering کمک می‌کند ولی secret را secure نمی‌کند. برای دادهٔ واقعاً حساس از backend استفاده کنید.

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| secret در Kotlin file | `BuildConfig` یا native |
| `local.properties` را commit کنید | `.gitignore` آن را دارد |
| `google-services.json` با key | آن فایل را هم gitignore کنید |
| BuildConfig را برای password | فقط برای API keys کم‌حساسیت |
| بدون fallback | `getProperty(key, "dev")` استفاده کنید |

---

## جمع‌بندی

در این جلسه Secrets management و Obfuscation را یاد گرفتید.

**جلسهٔ بعد:** `23-security/session-157-security-project/` — پروژه امنیت
