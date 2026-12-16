# جلسهٔ ۱۶۳ — پروژهٔ نهایی: سیستم Build کامل

## اهداف یادگیری
- ترکیب همهٔ مفاهیم Gradle: Kotlin DSL، version catalogs، KSP، flavors، ماژول‌ها، convention plugins
- طراحی یک ساختار build production-grade
- release build با signing و minification

## پیش‌نیازها
- جلسات ۱۵۸ تا ۱۶۲ این ماژول

## مدت پیشنهادی: ۱۲۰ دقیقه

## پروژه: اپ «نوبت‌دهی کلینیک» با Build کامل

ساختار پیشنهادی:

```text
settings.gradle.kts          ← include همهٔ ماژول‌ها + pluginManagement با Aliyun/google
build.gradle.kts (root)      ← خالی یا فقط tasks سراسری
buildSrc/                    ← convention plugins
    ├── android-application-convention.gradle.kts
    ├── android-library-convention.gradle.kts
    └── kotlin-convention.gradle.kts
gradle/libs.versions.toml    ← همهٔ نسخه‌ها در یک جا
app/                         ← convention plugin + flavors free/paid
core/common/                 ← مدل‌ها و ابزارها
core/data/                   ← Room + DataStore
feature/booking/             ← صفحهٔ رزرو نوبت
feature/patients/            ← لیست بیماران
```

## الزامات Build

۱. **Version catalog**: همهٔ dependencyها با alias در `libs.versions.toml`
۲. **Convention plugins**: هر ماژول فقط namespace و deps اختصاصی خودش را تعریف کند
۳. **Flavors**: `free` (۵ نوبت/روز) و `paid` (نامحدود) با `buildConfigField`
۴. **KSP**: Room با KSP (نه kapt)
۵. **Signing config**: release با keystore از `local.properties` (فایل keystore در repo نیست)

```kotlin
// app/build.gradle.kts
plugins { id("android-application-convention") }

android {
    namespace = "com.clinic.app"
    flavorDimensions += "tier"
    productFlavors {
        create("free") { dimension = "tier"; buildConfigField("int", "DAILY_LIMIT", "5") }
        create("paid") { dimension = "tier"; buildConfigField("int", "DAILY_LIMIT", "1000") }
    }
    signingConfigs {
        create("release") {
            storeFile = file(localProperties["storeFile"] ?: "release.keystore")
            storePassword = localProperties["storePassword"]
            keyAlias = localProperties["keyAlias"]
            keyPassword = localProperties["keyPassword"]
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            signingConfig = signingConfigs.getByName("release")
        }
    }
}
```

## Workflow روزمره

```bash
./gradlew :app:assembleFreeDebug      # توسعهٔ نسخهٔ رایگان
./gradlew :app:bundlePaidRelease      # خروجی فروشگاه برای نسخهٔ پولی
./gradlew :app:testDebugUnitTest      # تست‌ها
./gradlew lint                        # آنالیز استاتیک
```

## Checklist نهایی

- [ ] `settings.gradle.kts` با pluginManagement کامل
- [ ] version catalog بدون version تکراری
- [ ] هر ماژول با convention plugin
- [ ] حداقل ۲ ماژول feature مستقل
- [ ] flavors با رفتار متفاوت در کد (`BuildConfig.DAILY_LIMIT`)
- [ ] release signing بدون hardcode پسورد
- [ ] `google-services.json`/keystore در `.gitignore`

## جمع‌بندی

این جلسه همهٔ ماژول ۲۴ را جمع می‌کند. در `project/solution` یک پروژهٔ کامل چهارماژولی با convention plugin، flavors و KSP ساخته شده است.

**فاز بعد:** Phase 15 — Legacy Android، KMP و Publishing (جلسات ۱۶۴ تا ۱۷۸)
