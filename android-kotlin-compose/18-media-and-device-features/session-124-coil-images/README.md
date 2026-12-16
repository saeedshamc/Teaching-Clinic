# جلسه ۱۲۴ — Coil و Image Loading

## اهداف یادگیری

- Coil را راه‌اندازی کنید — `coil-compose` dependency.
- `AsyncImage` برای basic image loading.
- `SubcomposeAsyncImage` برای loading/error states.
- `ContentScale` و `Modifier.clip` برای styling.
- `ImageLoader` برای custom configuration.
- Memory و disk caching.

## پیش‌نیازها

- جلسهٔ ۱۲۳ کامل شده باشد.
- Compose basics را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
coil = "2.7.0"
coil-compose = { group = "io.coil-kt", name = "coil-compose", version.ref = "coil" }
```

```kotlin
dependencies {
    implementation(libs.coil.compose)
}
```

---

## بخش ۲ — Basic AsyncImage

```kotlin
AsyncImage(
    model = url,
    contentDescription = "Sample image",
    modifier = Modifier
        .size(200.dp)
        .clip(RoundedCornerShape(8.dp)),
    contentScale = ContentScale.Crop
)
```

### ContentScale

| Scale | توضیح |
|---|---|
| `Crop` | Fill bounds, crop overflow |
| `Fit` | Fit inside bounds |
| `FillBounds` | Stretch to fill |
| `Inside` | Fit inside, no upscale |
| `None` | Original size |

---

## بخش ۳ — SubcomposeAsyncImage

```kotlin
SubcomposeAsyncImage(
    model = url,
    contentDescription = "Sample image"
) {
    when (painter.state) {
        is AsyncImagePainter.State.Loading -> {
            Text("Loading...")
        }
        is AsyncImagePainter.State.Error -> {
            Text("Error loading image")
        }
        else -> SubcomposeAsyncImageContent()
    }
}
```

---

## بخش ۴ — Image Shapes

```kotlin
// Circle
.clip(CircleShape)

// Rounded corners
.clip(RoundedCornerShape(8.dp))

// Custom shape
.clip(GenericShape { size, _ ->
    // Custom path
})
```

---

## بخش ۵ — Custom ImageLoader

```kotlin
val imageLoader = ImageLoader.Builder(context)
    .memoryCache {
        MemoryCache.Builder()
            .maxSizePercent(context, 0.25)
            .build()
    }
    .diskCache {
        DiskCache.Builder()
            .directory(context.cacheDir.resolve("image_cache"))
            .maxSizeBytes(50 * 1024 * 1024)
            .build()
    }
    .build()

// Use in CompositionLocal
CompositionLocalProvider(LocalImageLoader provides imageLoader) {
    // Your app
}
```

---

## بخش ۶ — Coil Features

| Feature | توضیح |
|---|---|
| Memory cache | Fast, in-memory |
| Disk cache | Persistent, slower |
| Transformations | CircleCrop, RoundedCorners, Grayscale |
| Placeholders | Loading, error, fallback |
| Crossfade | Smooth transitions |
| SVG support | Vector graphics |

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget INTERNET permission | برای network images |
| `contentDescription` خالی | برای accessibility |
| `ContentScale.FillBounds` | distortion — از `Crop` استفاده کنید |
| forget `clip` | برای rounded corners |
| large images بدون resize | `size()` برای memory |

---

## جمع‌بندی

در این جلسه Coil، `AsyncImage`، `SubcomposeAsyncImage` و `ImageLoader` را یاد گرفتید.

**جلسهٔ بعد:** `18-media-and-device-features/session-125-camerax/` — CameraX
