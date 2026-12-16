# جلسه ۱۳۸ — Window Size Classes

## اهداف یادگیری

- چرا adaptive UI برای تبلت/foldable مهم است.
- `material3-window-size-class` و `calculateWindowSizeClass`.
- `WindowWidthSizeClass`: Compact / Medium / Expanded.
- `WindowHeightSizeClass`: Compact / Medium / Expanded.
- الگوی canonical: bottom bar برای Compact، rail برای Medium+.

## پیش‌نیازها

- جلسهٔ ۱۳۷ کامل شده باشد.
- آشنایی با Scaffold و Navigation.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — مشکل

اپی که برای گوشی طراحی شده روی تبلت کشیده و بی‌قیمت به نظر می‌رسد. Android راه‌حل official دارد: **Window Size Classes**.

| Width | بازه | دستگاه |
|---|---|---|
| Compact | < 600dp | گوشی portrait |
| Medium | 600–840dp | تبلت / گوشی landscape / foldable |
| Expanded | > 840dp | تبلت بزرگ / دسکتاپ |

---

## بخش ۲ — Setup

```toml
material3-window-size-class = { group = "androidx.compose.material3", name = "material3-window-size-class" }
```

```kotlin
@OptIn(ExperimentalMaterial3WindowSizeClassApi::class)
@Composable
fun MyApp() {
    val windowSizeClass = calculateWindowSizeClass(activity)
    // windowSizeClass.widthSizeClass / heightSizeClass
}
```

`calculateWindowSizeClass` به‌صورت خودکار با تغییرات configuration (rotation، fold، resize) به‌روز می‌شود.

---

## بخش ۳ — الگوی Canonical

```kotlin
Scaffold(
    bottomBar = {
        if (windowSizeClass.widthSizeClass == WindowWidthSizeClass.Compact) {
            NavigationBar { /* items */ }
        }
    }
) { padding ->
    Row(Modifier.padding(padding)) {
        if (windowSizeClass.widthSizeClass != WindowWidthSizeClass.Compact) {
            NavigationRail { /* items */ }
        }
        Content(Modifier.weight(1f))
    }
}
```

- Compact → `NavigationBar` (پایین)
- Medium/Expanded → `NavigationRail` (کنار)

---

## بخش ۴ — Height Size Class

```kotlin
when (windowSizeClass.heightSizeClass) {
    WindowHeightSizeClass.Compact -> // landscape phone — محتوای کمتر
    WindowHeightSizeClass.Medium -> // بیشتر پنجره‌ها
    WindowHeightSizeClass.Expanded -> // صفحه‌نمایش بزرگ
}
```

مثال: در height compact از `LazyRow` افقی به‌جای `LazyColumn` عمودی استفاده کنید.

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| چک کردن `screenWidthDp` دستی | از `calculateWindowSizeClass` استفاده کنید |
| `ExperimentalMaterial3WindowSizeClassApi` بدون OptIn | `@OptIn` بگذارید |
| فقط width چک کنید | height هم برای landscape مهم است |
| fixed layout برای همه | بر اساس size class شاخه بزنید |
| foldable را نادیده بگیرید | همان size class منطق را پوشش می‌دهد |

---

## جمع‌بندی

در این جلسه Window Size Classes و الگوی adaptive navigation را یاد گرفتید.

**جلسهٔ بعد:** `20-adaptive-and-multi-form-factor/session-139-tablets-foldables/` — تبلت و Foldable
