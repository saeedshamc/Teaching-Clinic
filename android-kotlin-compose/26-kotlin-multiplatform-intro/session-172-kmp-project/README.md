# جلسهٔ ۱۷۲ — پروژهٔ KMP: اپ کلینیک چندپلتفرمه

## اهداف یادگیری
- ترکیب همهٔ مفاهیم KMP/CMP در یک پروژهٔ واقعی
- لایه‌بندی shared code: model → repository → UI
- expect/actual برای platform APIs
- تست مشترک (commonTest)

## پیش‌نیازها
- جلسات ۱۷۰ و ۱۷۱
- Compose state و LazyColumn

## مدت پیشنهادی: ۱۲۰ دقیقه

## پروژه: اپ مدیریت بیماران

`project/solution` یک اپ سه‌لایه است:

```text
shared/src/commonMain/
├── Patient.kt                  ← model + repository (pure Kotlin)
├── Greeting.kt                 ← entry composable
└── ui/
    ├── ClinicComponents.kt     ← design system (Card, Button, TextField)
    └── PatientScreen.kt        ← صفحهٔ اصلی با لیست + فرم
```

هر دو `androidApp` و `desktopApp` فقط `SharedGreeting()` را صدا می‌زنند — همهٔ UI و logic مشترک است.

## معماری

```text
commonMain:
  data class Patient          ← model
  class PatientRepository     ← in-memory data (بعداً Room/SQLDelight KMP)
  @Composable PatientScreen   ← UI + state
  expect fun platformName()   ← platform detail

androidMain / jvmMain:
  actual fun platformName()   ← فقط تفاوت پلتفرم
```

## گسترش‌های پیشنهادی

- Room KMP یا SQLDelight برای persistence مشترک
- Ktor client مشترک برای API
- Navigation Compose Multiplatform برای چند صفحه
- `lifecycle-viewmodel` نسخهٔ KMP برای state management

## چک‌لیست

- [x] `commonMain` بدون import مخصوص platform
- [x] expect/actual فقط برای `platformName`
- [x] UI کامل در common (Card, TextField, LazyColumn)
- [x] هر دو app shell نازک
- [x] `jvmTest` و `assembleDebug` موفق

## جمع‌بندی

این جلسه فاز KMP را تمام می‌کند. در `project/solution` اپ کامل روی Android و Desktop از یک codebase اجرا می‌شود.

**فاز بعد:** Phase 17 — Publishing و CI/CD + Capstone نهایی
