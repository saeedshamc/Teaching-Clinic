# جلسهٔ ۱۶۸ — Compose Interop (AndroidView / ComposeView)

## اهداف یادگیری
- جاسازی Viewهای قدیمی (AndroidView) داخل Compose
- جاسازی Compose داخل layoutهای XML قدیمی (ComposeView)
- `AndroidViewBinding` برای databinding در Compose
- `dispose`/`update` lifecycle viewهای interop

## پیش‌نیازها
- Compose basics (فاز ۶)
- XML Views (جلسهٔ ۱۶۴)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — چرا Interop لازم است؟

هنگام migrate تدریجی یک اپ بزرگ به Compose، بعضی viewها هنوز XML هستند:
- کتابخانه‌های third-party که فقط View دارند
- viewهای سیستم پیچیده (MapView قدیمی، WebView سفارشی)
- کامپوننت‌های in-house که هنوز rewrite نشده‌اند

Interop به شما اجازه می‌دهد **ترکیب** کنید به‌جای rewrite یک‌باره.

## مبحث ۲ — AndroidView: View قدیمی داخل Compose

```kotlin
@Composable
fun LegacyBanner(modifier: Modifier = Modifier) {
    val context = LocalContext.current
    AndroidView(
        modifier = modifier,
        factory = { ctx -> LegacyBannerView(ctx) },   // یک‌بار ساخته می‌شود
        update = { view -> /* هر recomposition صدا زده می‌شود */ }
    )
}
```

پارامترها:
- `factory` — ساخت view (یک‌بار)
- `update` — به‌روزرسانی state (هر recomposition)
- `onRelease` — cleanup هنگام خروج از composition

## مبحث ۳ — AndroidViewBinding

اگر view شما XML است با ViewBinding:

```kotlin
AndroidViewBinding(
    factory = { inflater, parent, attachToParent ->
        ItemBannerBinding.inflate(inflater, parent, attachToParent)
    },
    update = { binding -> binding.title.text = "Hello" }
)
```

## مبحث ۴ — ComposeView: Compose داخل XML

جهت مخالف — یک composable را داخل Activity/Fragment قدیمی:

```xml
<!-- res/layout/activity_legacy.xml -->
<androidx.compose.ui.platform.ComposeView
    android:id="@+id/composeView"
    android:layout_width="match_parent"
    android:layout_height="match_parent" />
```

```kotlin
// در Activity قدیمی:
binding.composeView.setContent {
    MaterialTheme { ModernScreen() }
}
```

یا در Fragment:
```kotlin
binding.composeView.setContent { ModernScreen() }
```

## مبحث ۵ — الگوی Migrate تدریجی

```text
مرحله ۱: کل اپ XML + Activity قدیمی
مرحله ۲: یک بخش کوچک → ComposeView داخل همان Activity
مرحله ۳: ComposeView بزرگ‌تر → چند صفحهٔ Compose
مرحله ۴: Activityهای قدیمی یکی‌یکی حذف می‌شوند
مرحله ۵: فقط Compose می‌ماند
```

## اشتباهات رایج
- ساخت view جدید در `update` به‌جای `factory` → leak/recreate
- فراموش کردن `onRelease` برای viewهایی که resource نگه می‌دارند
- state Compose را مستقیم به view پاس دادن بدون `update` → UI کهنه می‌ماند

## جمع‌بندی

`project/solution` یک `LegacyBannerView` سفارشی را داخل Compose با `AndroidView` نمایش می‌دهد — `assembleDebug` موفق.

**جلسهٔ بعدی:** session-169 — مهاجرت Legacy به Compose (پروژه)
