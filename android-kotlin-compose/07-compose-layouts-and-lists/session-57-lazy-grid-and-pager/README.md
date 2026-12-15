# جلسه ۵۷ — LazyGrid و Pager

## اهداف یادگیری

- `LazyVerticalGrid` و `LazyHorizontalGrid` را بشناسید.
- `GridCells.Fixed` و `GridCells.Adaptive` را استفاده کنید.
- `HorizontalPager` و `VerticalPager` را بشناسید.
- `PagerState` را برای control pager استفاده کنید.
- Grid و Pager را ترکیب کنید.

## پیش‌نیازها

- جلسهٔ ۵۶ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — LazyVerticalGrid

`LazyVerticalGrid` برای grid با lazy loading:

```kotlin
LazyVerticalGrid(
    columns = GridCells.Fixed(3),
    modifier = Modifier.fillMaxSize(),
    horizontalArrangement = Arrangement.spacedBy(8.dp),
    verticalArrangement = Arrangement.spacedBy(8.dp),
    contentPadding = PaddingValues(16.dp)
) {
    items(items) { item ->
        Card { Text(item) }
    }
}
```

### GridCells.Fixed

```kotlin
GridCells.Fixed(3)  // همیشه ۳ ستون
```

### GridCells.Adaptive

```kotlin
GridCells.Adaptive(minSize = 100.dp)  // حداقل ۱۰۰dp — تعداد ستون خودکار
```

Adaptive برای responsive grids عالی است — روی phone ۲ ستون، روی tablet ۴ ستون.

---

## بخش ۲ — LazyHorizontalGrid

```kotlin
LazyHorizontalGrid(
    rows = GridCells.Fixed(2),
    modifier = Modifier.height(200.dp)
) {
    items(items) { item -> Card { Text(item) } }
}
```

---

## بخش ۳ — HorizontalPager

`HorizontalPager` برای swipeable pages:

```kotlin
val pagerState = rememberPagerState(pageCount = { pages.size })

HorizontalPager(state = pagerState) { page ->
    PageContent(pages[page])
}
```

### PagerState

```kotlin
pagerState.currentPage       // page فعلی (0-indexed)
pagerState.targetPage        // page در حال رفتن
pagerState.settledPage       // page نهایی بعد از animation

// scroll به page
scope.launch { pagerState.animateScrollToPage(2) }
```

---

## بخش ۴ — VerticalPager

```kotlin
VerticalPager(state = pagerState) { page ->
    PageContent(pages[page])
}
```

برای vertical swipe — مثل TikTok.

---

## بخش ۵ — Pager با Indicators

```kotlin
Column {
    HorizontalPager(state = pagerState, modifier = Modifier.weight(1f)) { page ->
        PageContent(page)
    }
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.Center
    ) {
        repeat(pages.size) { index ->
            Box(
                modifier = Modifier
                    .size(8.dp)
                    .padding(4.dp)
                    .background(
                        if (index == pagerState.currentPage) Color.Blue
                        else Color.Gray,
                        CircleShape
                    )
            )
        }
    }
}
```

---

## بخش 6 — Grid + Pager ترکیب

```kotlin
HorizontalPager(state = pagerState) { page ->
    when (page) {
        0 -> LazyVerticalGrid(columns = GridCells.Fixed(2)) { items(grid1) { Item(it) } }
        1 -> LazyVerticalGrid(columns = GridCells.Fixed(3)) { items(grid2) { Item(it) } }
        2 -> LazyColumn { items(list) { Item(it) } }
    }
}
```

---

## بخش ۷ — beyondBoundsPageCount

```kotlin
HorizontalPager(
    state = pagerState,
    beyondBoundsPageCount = 1  // یک page قبل و بعد را هم compose کن
) { page -> }
```

برای prefetch — page بعدی زودتر آماده می‌شود.

---

## بخش ۸ — Common Mistakes

| اشتباه | درست |
|---|---|
| `LazyVerticalGrid` بدون columns | `GridCells.Fixed` یا `Adaptive` لازم است |
| `rememberPagerState` بدون pageCount | `pageCount = { n }` لازم است |
| forget `pagerState` در HorizontalPager | `state = pagerState` |
| horizontal scroll در LazyRow | `LazyHorizontalGrid` برای grid افقی |
| page count hardcoded | `pageCount = { items.size }` |

---

## جمع‌بندی

در این جلسه LazyVerticalGrid، LazyHorizontalGrid، GridCells، HorizontalPager و VerticalPager را یاد گرفتید.

**جلسهٔ بعد:** `07-compose-layouts-and-lists/session-58-scaffold-appbar/` — Scaffold و AppBar
