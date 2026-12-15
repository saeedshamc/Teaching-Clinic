# جلسه ۵۹ — Custom Layout

## اهداف یادگیری

- `Layout` composable را بشناسید — ساختن layout سفارشی.
- `measurables` و `placeables` را درک کنید.
- `measure` و `place` phases را یاد بگیرید.
- `IntrinsicSize` و `SubcomposeLayout` را بشناسید.
- Custom layout برای Flow/Wrap بسازید.

## پیش‌نیازها

- جلسهٔ ۵۸ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — Layout چیست؟

`Layout` یک composable است که به شما اجازه می‌دهد اندازه و موقعیت فرزندان را خودتان تعیین کنید:

```kotlin
Layout(content = { Child1(); Child2() }) { measurables, constraints ->
    // measure phase — اندازه بگیرید
    val placeables = measurables.map { it.measure(constraints) }

    // layout phase — position تعیین کنید
    layout(width = constraints.maxWidth, height = constraints.maxHeight) {
        placeables[0].place(x = 0, y = 0)
        placeables[1].place(x = 100, y = 0)
    }
}
```

### دو Phase

1. **Measure** — هر child را با constraints بگیرید
2. **Place** — هر child را در position مشخص place کنید

---

## بخش ۲ — measurables و placeables

### measurables

```kotlin
measurables: List<Measurable>
```

هر `Measurable` یک child است که باید measure شود.

### placeables

```kotlin
val placeables = measurables.map { it.measure(constraints) }
```

`measure` یک `Placeable` برمی‌گرداند — با width، height و position.

---

## بخش ۳ — Constraints

```kotlin
constraints.maxWidth    // حداکثر width مجاز
constraints.maxHeight   // حداکثر height مجاز
constraints.minWidth    // حداقل width
constraints.minHeight   // حداقل height
```

برای measure کردن با constraints متفاوت:

```kotlin
it.measure(Constraints(maxWidth = 200.dp.roundToPx()))
```

---

## بخش ۴ — layout()

```kotlin
layout(width, height) {
    placeables.forEach { it.place(x, y) }
}
```

- `width`, `height` — اندازه final layout
- `place(x, y)` — place کردن هر placeable

---

## بخش ۵ — Flow Layout (Wrap)

```kotlin
@Composable
fun FlowRow(
    modifier: Modifier = Modifier,
    horizontalSpacing: Dp = 0.dp,
    verticalSpacing: Dp = 0.dp,
    content: @Composable () -> Unit
) {
    Layout(content = content, modifier = modifier) { measurables, constraints ->
        val placeables = measurables.map { it.measure(constraints) }
        var x = 0
        var y = 0
        var maxY = 0
        val hSpacing = horizontalSpacing.roundToPx()
        val vSpacing = verticalSpacing.roundToPx()

        layout(constraints.maxWidth, constraints.maxHeight) {
            placeables.forEach { placeable ->
                if (x + placeable.width > constraints.maxWidth && x > 0) {
                    x = 0
                    y += maxY + vSpacing
                    maxY = 0
                }
                placeable.placeRelative(x, y)
                x += placeable.width + hSpacing
                maxY = maxOf(maxY, placeable.height)
            }
        }
    }
}
```

این یک Flow layout ساده است — elementها wrap می‌شوند وقتی space تمام شود.

---

## بخش ۶ — IntrinsicSize

برای layoutهایی که نیاز به intrinsic size دارند:

```kotlin
Box(modifier = Modifier.height(IntrinsicSize.Min)) { }
Box(modifier = Modifier.width(IntrinsicSize.Max)) { }
```

Intrinsic sizes: `Min`, `Max` — برایmin/max size که children می‌خواهند.

---

## بخش ۷ — SubcomposeLayout

برای layoutهایی که نیاز به subcomposition دارند (مثل Lazy layouts):

```kotlin
SubcomposeLayout { constraints ->
    val placeables = subcompose("content") {
        Text("Dynamic")
    }.map { it.measure(constraints) }

    layout(constraints.maxWidth, constraints.maxHeight) {
        placeables.forEach { it.place(0, 0) }
    }
}
```

`SubcomposeLayout` برای LazyColumn و Pager استفاده می‌شود — وقتی نمی‌دانید چند child دارید.

---

## بخش ۸ — Common Mistakes

| اشتباه | درست |
|---|---|
| فراموش کردن `measure` | همهٔ measurables را measure کنید |
| `place` بدون measure | اول measure بعد place |
| infinite loop در measure | constraints را چک کنید |
| `layout` بدون width/height | اندازهٔ درست بدهید |
| forget `placeRelative` برای RTL | برای RTL از `placeRelative` استفاده کنید |

---

## جمع‌بندی

در این جلسه `Layout`، `measurables`، `placeables`، `measure`/`place`، `IntrinsicSize` و `SubcomposeLayout` را یاد گرفتید.

**جلسهٔ بعد:** `07-compose-layouts-and-lists/session-60-large-lists-performance/` — بهینه‌سازی لیست‌های بزرگ
