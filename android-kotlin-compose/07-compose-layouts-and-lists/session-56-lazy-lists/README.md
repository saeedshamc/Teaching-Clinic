# جلسه ۵۶ — LazyColumn و LazyRow

## اهداف یادگیری

- `LazyColumn` و `LazyRow` را بشناسید.
- `items` و `item` را استفاده کنید.
- Performance lazy lists را درک کنید.
- `key` برای stable items استفاده کنید.
- Nested lazy lists و common patterns را یاد بگیرید.

## پیش‌نیازها

- جلسهٔ ۵۵ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — چرا Lazy؟

`Column` همهٔ elementها را compose می‌کند — برای ۱۰۰۰ item کند است.

`LazyColumn` فقط itemهای visible را compose می‌کند — برای لیست‌های بزرگ ضروری است.

```kotlin
// BAD — برای لیست بزرگ
Column {
    items.forEach { Text(it) }  // همه compose می‌شوند
}

// GOOD — فقط visible items
LazyColumn {
    items(items) { Text(it) }
}
```

---

## بخش ۲ — LazyColumn

```kotlin
LazyColumn(
    modifier = Modifier.fillMaxSize(),
    verticalArrangement = Arrangement.spacedBy(8.dp),
    contentPadding = PaddingValues(16.dp)
) {
    items(items) { item ->
        Text(item)
    }
}
```

### items vs item

```kotlin
// items — برای لیست
items(items) { item -> Text(item) }
items(items, key = { it.id }) { item -> Text(item.name) }

// item — برای element تکی یا چند element
item { Text("Header") }
item { Divider() }
```

---

## بخش ۳ — LazyRow

```kotlin
LazyRow(
    horizontalArrangement = Arrangement.spacedBy(8.dp),
    contentPadding = PaddingValues(horizontal = 16.dp)
) {
    items(items) { item ->
        Card { Text(item) }
    }
}
```

---

## بخش ۴ — key برای Stable Items

```kotlin
items(items, key = { it.id }) { item ->
    ItemRow(item)
}
```

بدون key، Compose از position برای identify استفاده می‌کند — اگر list reorder شود، state اشتباه می‌شود.

### contentType

```kotlin
items(
    items = items,
    key = { it.id },
    contentType = { "item" }  // برای recycling optimization
) { item ->
    ItemRow(item)
}
```

---

## بخش ۵ — Nested Lazy Lists

### LazyRow داخل LazyColumn

```kotlin
LazyColumn {
    item {
        LazyRow {
            items(categories) { cat -> Chip(cat) }
        }
    }
    items(products) { product -> ProductCard(product) }
}
```

### LazyColumn داخل LazyColumn — مشکل‌ساز!

```kotlin
// BAD — LazyColumn داخل LazyColumn با scroll vertical
LazyColumn {
    item {
        LazyColumn { items(subItems) { Text(it) } }  // crash!
    }
}
```

راه‌حل: `Modifier.height(IntrinsicSize.Min)` یا `Modifier.weight` یا restructure.

---

## بخش ۶ — Sticky Headers

```kotlin
LazyColumn {
    stickyHeader {
        Text("Section A", modifier = Modifier.background(Color.White))
    }
    items(itemsA) { Text(it) }

    stickyHeader {
        Text("Section B", modifier = Modifier.background(Color.White))
    }
    items(itemsB) { Text(it) }
}
```

---

## بخش ۷ — ListState و Scroll

```kotlin
val listState = rememberLazyListState()

LazyColumn(state = listState) { }

// scroll to top
LaunchedEffect(Unit) {
    listState.animateScrollToItem(0)
}

// check if scrolled
val isScrolled = listState.firstVisibleItemIndex > 0
```

---

## بخش ۸ — Common Mistakes

| اشتباه | درست |
|---|---|
| `Column` برای لیست بزرگ | `LazyColumn` |
| فراموش کردن `key` | برای dynamic lists `key` بدهید |
| `items` بدون import | `androidx.compose.foundation.lazy.items` |
| LazyColumn داخل LazyColumn | `Modifier.height` یا restructure |
| compute در item | `remember` یا `derivedStateOf` |

---

## جمع‌بندی

در این جلسه LazyColumn، LazyRow، keys، sticky headers و nested lists را یاد گرفتید.

**جلسهٔ بعد:** `07-compose-layouts-and-lists/session-57-lazy-grid-and-pager/` — LazyGrid و Pager
