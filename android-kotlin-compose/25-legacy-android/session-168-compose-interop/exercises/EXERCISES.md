# تمرین‌های جلسهٔ ۱۶۸

## آسان
۱. یک `EditText` قدیمی را با `AndroidView` داخل Compose نمایش دهید و `update` برای sync متن.
۲. یک `ComposeView` داخل یک XML layout ساده بگذارید و یک composable ساده در آن setContent کنید.

## متوسط
۳. `AndroidViewBinding` با یک layout XML که ViewBinding دارد استفاده کنید.
۴. `onRelease` را برای یک view که bitmap نگه می‌دارد (`ImageView` با drawable بزرگ) پیاده کنید.

## سخت
۵. یک `MapView`/`WebView` legacy را با `AndroidView` جاسازی کنید و lifecycle آن را درست مدیریت کنید (onResume/onPause).
۶. یک الگوی «hybrid screen» بسازید: نصف صفحه Compose، نصف صفحه RecyclerView قدیمی — با state sync بین آن‌ها.
