# راه‌حل تمرین‌های جلسه ۱۲۴

## آسان

```kotlin
AsyncImage(
    model = url,
    contentDescription = "Image",
    modifier = Modifier.size(200.dp)
)
```

## متوسط

```kotlin
SubcomposeAsyncImage(
    model = url,
    contentDescription = "Image"
) {
    when (painter.state) {
        is AsyncImagePainter.State.Loading -> Text("Loading...")
        is AsyncImagePainter.State.Error -> Text("Error")
        else -> SubcomposeAsyncImageContent()
    }
}
```

## سخت

```kotlin
val imageLoader = ImageLoader.Builder(context)
    .memoryCache {
        MemoryCache.Builder()
            .maxSizePercent(context, 0.25)
            .build()
    }
    .build()

AsyncImage(model = url, imageLoader = imageLoader, contentDescription = null)
```
