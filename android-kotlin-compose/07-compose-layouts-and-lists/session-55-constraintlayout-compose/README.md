# جلسه ۵۵ — ConstraintLayout در Compose

## اهداف یادگیری

- `ConstraintLayout` در Compose را بشناسید.
- `createRefs` و `constrainAs` را استفاده کنید.
- `linkTo` و `bias` را بفهمید.
- Chain، Guideline و Barrier را بشناسید.
- کی و چرا از ConstraintLayout استفاده کنیم.

## پیش‌نیازها

- جلسهٔ ۵۴ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — ConstraintLayout چیست؟

`ConstraintLayout` یک layout قدرتمند است که elementها را با constraint به هم وصل می‌کند — برای complex layouts که Row/Column کافی نیستند.

```kotlin
ConstraintLayout {
    val (title, subtitle) = createRefs()

    Text(
        "Title",
        modifier = Modifier.constrainAs(title) {
            top.linkTo(parent.top)
            start.linkTo(parent.start)
        }
    )

    Text(
        "Subtitle",
        modifier = Modifier.constrainAs(subtitle) {
            top.linkTo(title.bottom, margin = 8.dp)
            start.linkTo(parent.start)
        }
    )
}
```

---

## بخش ۲ — createRefs و constrainAs

### createRefs

```kotlin
val (title, subtitle, button) = createRefs()
```

هر `createRefs` یک `ConstrainedLayoutReference` برمی‌گرداند — برای هر element یکی.

### constrainAs

```kotlin
modifier = Modifier.constrainAs(title) {
    top.linkTo(parent.top)
    start.linkTo(parent.start)
}
```

`constrainAs` می‌گوید این element به کدام reference تعلق دارد و constraintهایش چیست.

---

## بخش ۳ — linkTo

### link به parent

```kotlin
top.linkTo(parent.top)
bottom.linkTo(parent.bottom)
start.linkTo(parent.start)
end.linkTo(parent.end)
```

### link به element دیگر

```kotlin
top.linkTo(title.bottom, margin = 8.dp)
start.linkTo(parent.start)
end.linkTo(parent.end)
```

### link با margin

```kotlin
top.linkTo(title.bottom, margin = 16.dp)
```

---

## بخش ۴ — Dimension

برای width/height:

```kotlin
width = Dimension.fillToConstraints
height = Dimension.wrapContent
width = Dimension.preferred(200.dp)
width = Dimension.preferredWrapContent
```

### fillToConstraints

```kotlin
width = Dimension.fillToConstraints  // fill parent یا constraints
```

---

## بخش ۵ — Chains

Chain برای چند element که به هم linked هستند:

```kotlin
val (start, middle, end) = createRefs()

Text("Start", modifier = Modifier.constrainAs(start) {
    start.linkTo(parent.start)
    end.linkTo(middle.start)
    width = Dimension.fillToConstraints
})

Text("Middle", modifier = Modifier.constrainAs(middle) {
    start.linkTo(start.end)
    end.linkTo(end.start)
    width = Dimension.fillToConstraints
})

Text("End", modifier = Modifier.constrainAs(end) {
    start.linkTo(middle.end)
    end.linkTo(parent.end)
    width = Dimension.fillToConstraints
})
```

### Chain Style

```kotlin
createHorizontalChain(start, middle, end, chainStyle = ChainStyle.Spread)
createHorizontalChain(start, middle, end, chainStyle = ChainStyle.Packed)
createHorizontalChain(start, middle, end, chainStyle = ChainStyle.SpreadInside)
```

---

## بخش ۶ — Guideline و Barrier

### Guideline

```kotlin
val guideline = createGuidelineFromStart(0.5f)  // 50% از start

Text("Left", modifier = Modifier.constrainAs(left) {
    end.linkTo(guideline)
})
Text("Right", modifier = Modifier.constrainAs(right) {
    start.linkTo(guideline)
})
```

### Barrier

```kotlin
val barrier = createBarrier(start = listOf(ref1.end, ref2.end))

Text("Below barrier", modifier = Modifier.constrainAs(below) {
    top.linkTo(barrier)
})
```

Barrier وقتی چند element به یک طرف barrier linked هستند — وقتی بزرگ‌ترین تغییر کند، barrier هم تغییر می‌کند.

---

## بخش ۷ — bias

`bias` برای position در فضای خالی:

```kotlin
top.linkTo(parent.top)
bottom.linkTo(parent.bottom)
verticalBias = 0.3f  // 30% از بالا، 70% از پایین
```

- `0f` — top
- `0.5f` — center
- `1f` — bottom

---

## بخش ۸ — کی ConstraintLayout استفاده کنیم؟

| مورد | ConstraintLayout | Row/Column |
|---|---|---|
| simple layout | ❌ | ✅ |
| complex relative positioning | ✅ | ❌ |
| overlapping elements | ✅ | ❌ |
| dynamic constraints | ✅ | ❌ |
| form با labels | ✅ | ممکن است |

---

## بخش ۹ — Common Mistakes

| اشتباه | درست |
|---|---|
| فراموش کردن `createRefs` | برای هر element یک ref بسازید |
| `constrainAs` بدون ref | ref را از `createRefs` بگیرید |
| circular constraints | A→B→A ممنوع است |
| `width` بدون `Dimension` | `Dimension.fillToConstraints` یا `wrapContent` |
| hardcoded position | constraint استفاده کنید |

---

## جمع‌بندی

در این جلسه ConstraintLayout، createRefs، constrainAs، linkTo، chains، guidelines و barriers را یاد گرفتید.

**جلسهٔ بعد:** `07-compose-layouts-and-lists/session-56-lazy-lists/` — LazyColumn و LazyRow
