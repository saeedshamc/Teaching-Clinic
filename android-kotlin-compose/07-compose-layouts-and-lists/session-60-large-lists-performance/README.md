# جلسه ۶۰ — بهینه‌سازی لیست‌های بزرگ

## اهداف یادگیری

- Performance لیست‌های بزرگ را درک کنید.
- `key` و `contentType` را برای stable items استفاده کنید.
- `@Immutable`/`@Stable` برای data classes را بشناسید.
- `derivedStateOf` و `LazyListState` را برای scroll optimization استفاده کنید.
- Common performance pitfalls را بشناسید.

## پیش‌نیازها

- جلسهٔ ۵۹ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — چرا لیست‌های بزرگ کند می‌شوند؟

`Column` همهٔ items را compose می‌کند — برای ۱۰۰۰ item:

- ۱۰۰۰ composable در composition
- همه render می‌شوند
- memory و CPU بالا

`LazyColumn` فقط visible items را compose می‌کند — ولی هنوز می‌تواند بهینه شود.

---

## بخش ۲ — key برای Stable Items

```kotlin
// BAD — بدون key
items(contacts) { contact -> ContactRow(contact) }

// GOOD — با key
items(contacts, key = { it.id }) { contact -> ContactRow(contact) }
```

### چرا key مهم است؟

- Compose می‌فهمد کدام item اضافه/حذف/تغییر کرده
- state حفظ می‌شود وقتی list reorder می‌شود
- animations درست کار می‌کند

---

## بخش ۳ — contentType

```kotlin
items(
    items = contacts,
    key = { it.id },
    contentType = { "contact" }  // همه یک type هستند
) { contact -> ContactRow(contact) }
```

`contentType` به Compose می‌گوید کدام items مشابه هستند — برای recycling optimization.

برای heterogeneous lists:

```kotlin
items(mixedItems, key = { it.id }, contentType = { it.type }) { item ->
    when (item.type) {
        "header" -> Header(item)
        "item" -> Item(item)
    }
}
```

---

## بخش ۴ — @Immutable و @Stable

```kotlin
// GOOD — immutable
@Immutable
data class Contact(val id: Int, val name: String, val phone: String)

// GOOD — stable
@Stable
class ContactViewModel {
    val contacts = mutableStateListOf<Contact>()
}
```

### چرا مهم است؟

- اگر data class immutable باشد، Compose می‌فهمد تغییر نکرده → skip recomposition
- اگر `var` داشته باشد → unstable → همیشه recomposition

---

## بخش ۵ — derivedStateOf برای Scroll

```kotlin
val listState = rememberLazyListState()
val showScrollToTop by remember {
    derivedStateOf { listState.firstVisibleItemIndex > 10 }
}

if (showScrollToTop) {
    // show scroll to top button
}
```

`derivedStateOf` فقط وقتی `firstVisibleItemIndex` تغییر کند محاسبه می‌کند — نه در هر recomposition.

---

## بخش ۶ — LazyListState

```kotlin
val listState = rememberLazyListState()

LazyColumn(state = listState) { }

// scroll to top
LaunchedEffect(Unit) {
    listState.animateScrollToItem(0)
}

// check scroll position
val isAtTop = listState.firstVisibleItemIndex == 0
val isAtBottom = listState.firstVisibleItemIndex + listState.layoutInfo.visibleItemsInfo.size >= totalItems
```

---

## بخش ۷ — Performance Checklist

- [ ] `LazyColumn`/`LazyRow` برای لیست‌ها
- [ ] `key` برای stable items
- [ ] `contentType` برای heterogeneous lists
- [ ] `@Immutable` برای data classes
- [ ] `remember` برای computations
- [ ] `derivedStateOf` برای scroll state
- [ ] `Modifier.weight` به جای nested weights
- [ ] `rememberLazyListState` برای scroll control

---

## بخش ۸ — Common Mistakes

| اشتباه | درست |
|---|---|
| `Column` برای لیست بزرگ | `LazyColumn` |
| بدون `key` | `key = { it.id }` |
| `var` در data class | `val` یا `@Immutable` |
| compute در item | `remember` یا `derivedStateOf` |
| `LaunchedEffect` بدون key | key مناسب بدهید |
| nested LazyColumn | `Modifier.height` یا restructure |

---

## بخش ۹ — Paging 3 (اشاره)

برای لیست‌های بسیار بزرگ (هزاران item)، از Paging 3 استفاده کنید — در فاز ۱۶ پوشش داده می‌شود.

```kotlin
// Paging 3 — session 65+ 
val pagingData = Pager(PagingConfig(pageSize = 20)) {
    ContactPagingSource()
}.flow.collectAsLazyPagingItems()

LazyColumn {
    items(pagingData) { contact -> ContactRow(contact) }
}
```

---

## جمع‌بندی

در این جلسه key، contentType، @Immutable، derivedStateOf، LazyListState و performance checklist را یاد گرفتید.

**جلسهٔ بعد:** `07-compose-layouts-and-lists/session-61-contacts-list-project/` — پروژه لیست مخاطبین
