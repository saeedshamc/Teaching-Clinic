# جلسه ۱۳۱ — پروژه گالری عکس

پروژهٔ نهایی فاز ۱۱ — ترکیب Coil، photo picker و LazyVerticalGrid.

## اهداف یادگیری

- `ActivityResultContracts.GetMultipleContents` برای انتخاب چند عکس.
- نمایش `Uri`ها با `rememberAsyncImagePainter`.
- گرید adaptive برای layout ریسپانسیو.
- مدیریت state برای لیست انتخاب‌شده.

## پیش‌نیازها

- جلسهٔ ۱۳۰ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — ساختار کلی

```kotlin
var selectedImages by remember { mutableStateOf<List<Uri>>(emptyList()) }

val picker = rememberLauncherForActivityResult(
    contract = ActivityResultContracts.GetMultipleContents()
) { uris -> selectedImages = uris }
```

---

## بخش ۲ — گرید عکس‌ها

```kotlin
LazyVerticalGrid(
    columns = GridCells.Adaptive(minSize = 120.dp),
    horizontalArrangement = Arrangement.spacedBy(4.dp),
    verticalArrangement = Arrangement.spacedBy(4.dp)
) {
    items(selectedImages) { uri ->
        Image(
            painter = rememberAsyncImagePainter(uri),
            contentDescription = "Photo",
            contentScale = ContentScale.Crop,
            modifier = Modifier.fillMaxWidth()
        )
    }
}
```

---

## بخش ۳ — صفحه جزئیات (پیشرفته)

```kotlin
var detailImage by remember { mutableStateOf<Uri?>(null) }

if (detailImage != null) {
    DetailScreen(uri = detailImage!!, onBack = { detailImage = null })
} else {
    GalleryGrid(images = selectedImages, onClick = { detailImage = it })
}
```

---

## بخش ۴ — حذف از لیست

```kotlin
selectedImages = selectedImages.filter { it != uri }
```

> توجه: این فقط از لیست UI حذف می‌کند؛ فایل اصلی در MediaStore دست‌نخورده می‌ماند.

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| `rememberAsyncImagePainter(uri)` بدون `Uri` | `Uri` را مستقیم پاس بدهید |
| `contentDescription` خالی | برای accessibility متن توضیحی بگذارید |
| گرید بدون `Adaptive` | `GridCells.Adaptive` برای ریسپانسیو |
| state گمشده بعد از rotation | در پروژهٔ واقعی از `rememberSaveable` یا ViewModel استفاده کنید |

---

## جمع‌بندی

این پروژه `ActivityResultContracts`، Coil و LazyVerticalGrid را ترکیب می‌کند.

**فاز ۱۱ کامل شد.** فاز بعدی: `19-firebase-and-backend-services/` — Firebase Auth، Firestore، FCM و Crashlytics.
