# جلسه ۱۴۱ — پروژه Adaptive

پروژهٔ نهایی فاز ۱۲ — ترکیب همهٔ مفاهیم adaptive در یک اپ واقعی.

## اهداف یادگیری

- ترکیب `WindowSizeClass` با navigation و content.
- `NavigationBar` برای Compact، `NavigationRail` برای Medium+.
- Canonical list-detail در تب اصلی.
- `rememberSaveable` برای persistence.
- ساختار composableهای قابل‌استفادهٔ مجدد.

## پیش‌نیازها

- جلسات ۱۳۸ و ۱۳۹ کامل شده باشند.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — ساختار کلی

```kotlin
@Composable
fun AdaptiveClinicApp(windowSizeClass: WindowSizeClass) {
    var tab by rememberSaveable { mutableIntStateOf(0) }
    var selected by rememberSaveable { mutableStateOf<Appointment?>(null) }
    val isCompact = windowSizeClass.widthSizeClass == WindowWidthSizeClass.Compact

    Scaffold(
        bottomBar = { if (isCompact) NavigationBar { /* tabs */ } }
    ) { padding ->
        Row(Modifier.padding(padding)) {
            if (!isCompact) NavigationRail { /* tabs */ }
            Content(tab, isCompact, selected, ...)
        }
    }
}
```

---

## بخش ۲ — Navigation

| Size | کامپوننت |
|---|---|
| Compact | `NavigationBar` (پایین) |
| Medium | `NavigationRail` (کنار) |
| Expanded | `NavigationRail` یا `PermanentNavigationDrawer` |

---

## بخش ۳ — List-Detail

```kotlin
if (isCompact) {
    if (selected == null) List() else Detail()
} else {
    Row {
        List(Modifier.weight(1f))
        VerticalDivider()
        Detail(Modifier.weight(2f))
    }
}
```

---

## بخش ۴ — State Persistence

```kotlin
var tab by rememberSaveable { mutableIntStateOf(0) }
var selected by rememberSaveable { mutableStateOf<Appointment?>(null) }
```

`rememberSaveable` در rotation و process death state را حفظ می‌کند.

---

## بخش ۵ — Composableهای قابل‌استفادهٔ مجدد

```kotlin
@Composable
fun AppointmentList(items: List<Appointment>, onSelect: (Appointment) -> Unit, modifier: Modifier)

@Composable
fun AppointmentDetail(a: Appointment, onBack: (() -> Unit)?, modifier: Modifier)
```

هر کدام `modifier` می‌گیرند — parent اندازه را کنترل می‌کند.

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| `remember` برای tab/selected | `rememberSaveable` استفاده کنید |
| navigation جدا برای هر size | یک state، UI متفاوت |
| بدون empty state | "Select an item" نمایش دهید |
| composable بدون `modifier` | همیشه `modifier` parameter بگیرید |
| `weight` بدون `fillMaxHeight` | ارتفاع کامل بدهید |

---

## جمع‌بندی

این پروژه همهٔ مفاهیم adaptive را در یک اپ کامل ترکیب می‌کند — پایان فاز ۱۲.

**فاز بعدی:** `21-testing-and-quality/` — JUnit، MockK، Turbine، Compose UI Test.
