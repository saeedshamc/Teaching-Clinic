# جلسه ۱۳۹ — تبلت و Foldable

## اهداف یادگیری

- Canonical layout: List-Detail.
- `WindowWidthSizeClass` برای تعیین تعداد pane.
- Compact: navigation بین صفحات.
- Medium/Expanded: دو پنل کنار هم.
- Foldable و hinge awareness (مروری).

## پیش‌نیازها

- جلسهٔ ۱۳۸ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — List-Detail

الگوی استاندارد برای اپ‌هایی مثل Mail، Settings، Patients:

- لیست در یک pane.
- جزئیات در pane دیگر.

| Size | رفتار |
|---|---|
| Compact | فقط لیست یا فقط جزئیات — با Back برگردید |
| Medium | لیست + جزئیات کنار هم |
| Expanded | لیست + جزئیات + شاید pane سوم |

---

## بخش ۲ — پیاده‌سازی

```kotlin
var selected by remember { mutableStateOf<Patient?>(null) }
val isCompact = windowSizeClass.widthSizeClass == WindowWidthSizeClass.Compact

if (isCompact) {
    if (selected == null) {
        PatientList(patients, onSelect = { selected = it })
    } else {
        PatientDetail(selected!!, onBack = { selected = null })
    }
} else {
    Row {
        PatientList(patients, onSelect = { selected = it }, Modifier.weight(1f))
        VerticalDivider()
        PatientDetail(selected, Modifier.weight(2f))
    }
}
```

---

## بخش ۳ — State Persistence

```kotlin
var selected by rememberSaveable { mutableStateOf<Patient?>(null) }
```

در rotation یا fold state از دست نرود.

---

## بخش ۴ — Foldable و Hinge

```kotlin
val layoutInfo by WindowInfoTracker.getOrCreate(activity)
    .windowLayoutInfo(activity)
    .collectAsState(initial = WindowLayoutInfo(emptyList()))

val hinge = layoutInfo.displayFeatures.filterIsInstance<FoldingFeature>().firstOrNull()
```

- `FoldingFeature` برای foldableها.
- `isSeparating` برای تشخیص حالت tabletop.

> در Compose ساده، همان `WindowSizeClass` کافی است — hinge awareness برای caseهای خاص.

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| دو pane در Compact | فقط یکی را نشان دهید |
| state بدون `rememberSaveable` | rotation state را پاک می‌کند |
| `weight` بدون `fillMaxHeight` | ارتفاع کامل بدهید |
| بدون empty state برای detail | "Select an item" نمایش دهید |
| hinge را نادیده بگیرید | برای foldableها مهم است |

---

## جمع‌بندی

در این جلسه الگوی List-Detail برای تبلت و foldable را پیاده‌سازی کردید.

**جلسهٔ بعد:** `20-adaptive-and-multi-form-factor/session-140-wear-tv-auto/` — Wear OS، TV و Auto
