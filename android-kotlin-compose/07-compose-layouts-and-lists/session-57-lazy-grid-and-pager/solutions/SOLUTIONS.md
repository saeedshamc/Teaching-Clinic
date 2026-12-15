# راه‌حل تمرین‌های جلسه ۵۷

## آسان

```kotlin
LazyVerticalGrid(columns = GridCells.Fixed(3)) {
    items(items) { Text("$it") }
}
```

```kotlin
HorizontalPager(state = rememberPagerState(pageCount = { 3 })) { page ->
    Text("Page $page")
}
```

```kotlin
GridCells.Fixed(4)  // ۴ ستون
```

## متوسط

```kotlin
GridCells.Adaptive(minSize = 100.dp)
```

```kotlin
Text("Page ${pagerState.currentPage + 1}")
```

## سخت

```kotlin
VerticalPager(state = pagerState) { page -> }
```
