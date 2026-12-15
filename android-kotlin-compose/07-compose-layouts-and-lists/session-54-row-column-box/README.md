# جلسه ۵۴ — Row، Column و Box

## اهداف یادگیری

- Row، Column و Box را بشناسید و استفاده کنید.
- Arrangement و Alignment را درک کنید.
- `Modifier.weight` را استفاده کنید.
- Box برای overlap و alignment استفاده کنید.
- Common layout patterns را یاد بگیرید.

## پیش‌نیازها

- جلسهٔ ۵۳ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — Row

`Row` elementها را به‌صورت افقی می‌چیند:

```kotlin
Row {
    Text("Item 1")
    Text("Item 2")
    Text("Item 3")
}
```

### Arrangement (فاصله‌گذاری افقی)

```kotlin
Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { }
Row(horizontalArrangement = Arrangement.SpaceBetween) { }
Row(horizontalArrangement = Arrangement.SpaceAround) { }
Row(horizontalArrangement = Arrangement.SpaceEvenly) { }
Row(horizontalArrangement = Arrangement.Center) { }
Row(horizontalArrangement = Arrangement.End) { }
```

### Alignment (تراز عمودی)

```kotlin
Row(verticalAlignment = Alignment.CenterVertically) { }
Row(verticalAlignment = Alignment.Top) { }
Row(verticalAlignment = Alignment.Bottom) { }
```

---

## بخش ۲ — Column

`Column` elementها را به‌صورت عمودی می‌چیند:

```kotlin
Column {
    Text("Line 1")
    Text("Line 2")
    Text("Line 3")
}
```

### Arrangement (فاصله‌گذاری عمودی)

```kotlin
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) { }
Column(verticalArrangement = Arrangement.SpaceBetween) { }
Column(verticalArrangement = Arrangement.Center) { }
Column(verticalArrangement = Arrangement.Bottom) { }
```

### Alignment (تراز افقی)

```kotlin
Column(horizontalAlignment = Alignment.CenterHorizontally) { }
Column(horizontalAlignment = Alignment.Start) { }
Column(horizontalAlignment = Alignment.End) { }
```

---

## بخش ۳ — Modifier.weight

`weight` برای تقسیم فضای باقی‌مانده:

```kotlin
Row {
    Text("Fixed", modifier = Modifier.width(100.dp))
    Text("Flexible", modifier = Modifier.weight(1f))  // باقی‌مانده فضا
}

Column {
    Text("Header")
    LazyColumn(modifier = Modifier.weight(1f)) { }   // لیست flexible
}
```

- `weight(1f)` — نسبت به سایر weightها
- `weight(2f)` — دو برابر فضا
- بدون weight — اندازهٔ طبیعی

---

## بخش ۴ — Box

`Box` elementها را روی هم می‌چیند:

```kotlin
Box(
    modifier = Modifier.size(200.dp),
    contentAlignment = Alignment.Center
) {
    Text("Background")
    Icon(Icons.Filled.Star, "Star", Modifier.align(Alignment.TopEnd))
    Text("Overlay", Modifier.align(Alignment.BottomStart))
}
```

### Alignment در Box

```kotlin
Alignment.TopStart
Alignment.TopCenter
Alignment.TopEnd
Alignment.CenterStart
Alignment.Center
Alignment.CenterEnd
Alignment.BottomStart
Alignment.BottomCenter
Alignment.BottomEnd
```

---

## بخش ۵ — Common Layout Patterns

### Card with Icon

```kotlin
Card {
    Row(
        modifier = Modifier.padding(16.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Icon(Icons.Filled.Star, "Star")
        Column(modifier = Modifier.padding(start = 16.dp)) {
            Text("Title")
            Text("Subtitle")
        }
    }
}
```

### Centered Content

```kotlin
Box(
    modifier = Modifier.fillMaxSize(),
    contentAlignment = Alignment.Center
) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text("Title")
        Text("Subtitle")
    }
}
```

### List Item

```kotlin
Row(
    modifier = Modifier
        .fillMaxWidth()
        .padding(16.dp),
    verticalAlignment = Alignment.CenterVertically
) {
    Icon(Icons.Filled.Person, "Avatar")
    Column(modifier = Modifier.padding(start = 16.dp).weight(1f)) {
        Text("Name")
        Text("Email")
    }
    Icon(Icons.Filled.MoreVert, "More")
}
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| فراموش کردن `fillMaxWidth` | برای Row/Column معمولاً لازم است |
| `weight` بدون `fillMaxWidth` | weight فقط در parent با bounded size کار می‌کند |
| hardcoded size | `Modifier.weight` یا `fillMaxWidth` |
| `Arrangement` اشتباه | SpaceBetween برای spread، spacedBy برای gap |
| Box بدون alignment | `contentAlignment` یا `Modifier.align` |

---

## جمع‌بندی

در این جلسه Row، Column، Box، Arrangement، Alignment و weight را یاد گرفتید.

**جلسهٔ بعد:** `07-compose-layouts-and-lists/session-55-constraintlayout-compose/` — ConstraintLayout در Compose
