# جلسهٔ ۱۶۹ — مهاجرت Legacy به Compose (پروژه)

## اهداف یادگیری
- استراتژی migrate تدریجی یک اپ XML/Fragment به Compose
- نگاشت UI elements قدیمی به معادل‌های Compose
- حفظ functionality در حین تغییر UI framework
- تصمیم‌گیری: چه چیزی را نگه دارید و چه چیزی را بازنویسی کنید

## پیش‌نیازها
- جلسات ۱۶۴–۱۶۸ این ماژول
- Compose navigation و state

## مدت پیشنهادی: ۱۲۰ دقیقه

## پروژه: فرم ثبت بیمار — قبل و بعد

`project/solution` دو پیاده‌سازی از یک صفحه را دارد:

### BEFORE — `legacy/LegacyPatientActivity.kt`
- XML layout با ViewBinding
- `findViewById`-style manual wiring
- validation با `if/else` روی viewها
- لیست نیازمند RecyclerView جداگانه

### AFTER — `MainActivity.kt` (Compose)
- `OutlinedTextField` + `isError` state
- `LazyColumn` برای لیست — بدون Adapter
- state hoisted با `remember`

## چک‌لیست Migration

| Legacy | Compose |
|---|---|
| `activity_main.xml` | `@Composable fun Screen()` |
| `findViewById`/ViewBinding | state variables |
| `setOnClickListener` | `onClick = { }` lambda |
| `RecyclerView` + Adapter | `LazyColumn` + `items()` |
| `EditText` + manual validation | `OutlinedTextField` + `isError` |
| `Intent` explicit | Navigation Compose یا callback |
| `Toast` | `Snackbar` یا state-driven UI |
| `onSaveInstanceState` | `rememberSaveable` |

## استراتژی‌های Migration

**۱. Big bang** — کل اپ یک‌جا rewrite. فقط برای اپ‌های کوچک.

**۲. Strangler fig (توصیه‌شده)** — صفحه‌به‌صفحه:
- هر صفحهٔ جدید را Compose بنویسید
- با `ComposeView` در Activity قدیمی میزبانی کنید
- صفحه‌های قدیمی را یکی‌یکی حذف کنید

**۳. Hybrid موقت** — بعضی viewها (نقشه، camera) هنوز `AndroidView` هستند تا وقتی rewrite نشده‌اند.

## چه چیزی را بازنویسی نکنید؟

- **Business logic**: ViewModel، repository، UseCaseها دست‌نخورده می‌مانند — فقط UI layer عوض می‌شود
- **Tests**: unit testهای ViewModel/UseCase همان‌ها می‌مانند
- **Resources**: drawable، string، color قابل استفاده مجددند

## اشتباهات رایج
- rewrite کردن منطق business در Compose → دو source of truth
- حذف testهای unit چون «UI عوض شد»
- migrate کردن همه‌چیز در یک PR بزرگ → review غیرممکن

## جمع‌بندی

این جلسه جمع‌بندی ماژول Legacy است: XML، Fragment، AsyncTask، Java interop، Compose interop و حالا migration end-to-end. `project/solution` هر دو نسخه را کنار هم دارد — `assembleDebug` موفق.

**فاز بعد:** Phase 16 — Kotlin Multiplatform، Publishing و Capstone (جلسات ۱۷۰ تا ۱۸۲)
