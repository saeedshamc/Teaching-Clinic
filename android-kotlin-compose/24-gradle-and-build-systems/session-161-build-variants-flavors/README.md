# جلسهٔ ۱۶۱ — Build Variants و Product Flavors

## اهداف یادگیری
- فهم انواع build variant (build type × flavor)
- استفاده از `productFlavors` برای نسخهٔ رایگان/پولی
- فیلدهای `buildConfigField` برای تنظیمات هر نسخه
- نسخه‌بندی جداگانه برای هر flavor

## پیش‌نیازها
- جلسهٔ ۱۵۸ (Gradle Kotlin DSL)
- جلسهٔ ۱۵۹ (Version Catalogs)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Build Variants چیست؟

یک **variant** = یک `buildType` × یک `productFlavor`:

```
flavors:  free × buildTypes: debug/release  →  freeDebug, freeRelease
          paid × buildTypes: debug/release  →  paidDebug, paidRelease
```

دستورهای build/assemble/test برای هر کدام جدا هستند:
- `:app:assembleFreeDebug`
- `:app:assemblePaidRelease`

## مبحث ۲ — Product Flavors در Kotlin DSL

```kotlin
flavorDimensions += "tier"   // دسته‌بندی flavorها
productFlavors {
    create("free") {
        dimension = "tier"
        applicationIdSuffix = ".free"      // com.app → com.app.free
        buildConfigField("boolean", "IS_PREMIUM", "false")
        buildConfigField("int", "MAX_PATIENTS", "10")
    }
    create("paid") {
        dimension = "tier"
        applicationIdSuffix = ".paid"
        buildConfigField("boolean", "IS_PREMIUM", "true")
        buildConfigField("int", "MAX_PATIENTS", "1000")
    }
}
```

- `dimension` برای flavorهایی که باید همزمان فعال شوند (مثلاً `tier` × `region`)
- `applicationIdSuffix` یعنی دو flavor می‌توانند **همزمان نصب** باشند
- `buildConfigField` ثابت‌های compile-time می‌سازد که در `BuildConfig` در دسترس‌اند

## مبحث ۳ — Source Sets هر Flavor

```text
app/src/free/java/...   ← فقط برای free
app/src/paid/java/...   ← فقط برای paid
app/src/main/java/...   ← برای همه
```

مثلاً در `paid` یک `PremiumFeature.kt` وجود دارد که در `free` نیست — کامپایلر هر variant فقط source set خودش را می‌بیند.

## مبحث ۴ — چک کردن variant فعال در کد

```kotlin
if (BuildConfig.IS_PREMIUM) {
    // امکانات نسخهٔ پولی
}
```

یا با flavor-specific class:

```kotlin
// paid/src/.../FlavorConfig.kt
object FlavorConfig { const val TIER = "paid" }
// free/src/.../FlavorConfig.kt
object FlavorConfig { const val TIER = "free" }
```

## مبحث ۵ — Gradle Commands

```bash
./gradlew tasks --all | grep assemble        # دیدن همهٔ variantها
./gradlew :app:assembleFreeDebug
./gradlew :app:assemblePaidRelease
```

## اشتباهات رایج
- فراموش کردن `flavorDimensions` قبل از `productFlavors`
- استفاده از `BuildConfig` بدون فعال‌سازی `buildFeatures.buildConfig = true`
- suffix یکسان برای همه — بعداً نمی‌توان دو نسخه را همزمان نصب کرد
- کد مشترک flavorها را در `main` نگذارید وقتی رفتار متفاوت می‌خواهید

## جمع‌بندی

Build flavors برای «یک اپ، چند نسخه» — رایگان/پولی، داخلی/خارجی، با/بدون feature — است. در `project/solution` هر دو variant (`free` و `paid`) کامپایل می‌شوند.

**جلسهٔ بعدی:** session-162 — چندماژولی و Convention Plugins
