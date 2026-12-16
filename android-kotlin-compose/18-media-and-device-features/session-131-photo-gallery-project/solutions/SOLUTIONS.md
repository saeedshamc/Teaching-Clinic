# راه‌حل تمرین‌های جلسه ۱۳۱

## آسان

```kotlin
implementation(libs.coil.compose)
```

```kotlin
LazyVerticalGrid(columns = GridCells.Adaptive(minSize = 120.dp)) { ... }
```

## متوسط

```kotlin
val picker = rememberLauncherForActivityResult(
    contract = ActivityResultContracts.GetMultipleContents()
) { uris -> selectedImages = uris }
picker.launch("image/*")
```

```kotlin
Image(
    painter = rememberAsyncImagePainter(uri),
    contentDescription = "Photo",
    contentScale = ContentScale.Crop
)
```

## سخت

برای صفحه جزئیات یک `selectedImage: Uri?` state اضافه کنید و با `if (selected != null)` صفحهٔ بزرگ نمایش دهید.

برای حذف:

```kotlin
selectedImages = selectedImages - uri
```
