# تمرین‌های جلسهٔ ۱۷۰

## آسان
۱. یک `expect fun currentTimeMillis(): Long` اضافه کنید با actual در androidMain و jvmMain.
۲. یک `data class Patient` در commonMain تعریف کنید و در هر دو اپ استفاده کنید.

## متوسط
۳. `expect class PlatformContext` بسازید که در Android `Context` و در JVM یک wrapper ساده باشد.
۴. یک `commonTest` برای یک function خالص (بدون expect) بنویسید که روی هر دو target pass شود.

## سخت
۵. یک `expect fun formatDate(timestamp: Long): String` با actual متفاوت در هر platform (JVM از `java.time`، Android از `android.text.format`) پیاده کنید.
۶. ساختار `shared` را به `core` + `feature` دو ماژول KMP تقسیم کنید و dependency direction را مستند کنید.
