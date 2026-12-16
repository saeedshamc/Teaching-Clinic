# تمرین‌های جلسهٔ ۱۶۱ — Build Variants

## آسان
۱. یک flavor سوم با نام `beta` اضافه کنید که `buildConfigField("boolean", "BETA", "true")` داشته باشد.
۲. برای هر سه flavor یک `applicationIdSuffix` متفاوت تعریف کنید.

## متوسط
۳. در source set مخصوص `free` یک composable متفاوت برای پیام خوش‌آمد بسازید و در `paid` پیام دیگر — هر کدام در پوشهٔ خودش.
۴. با دستور `./gradlew :app:assemblePaidRelease` خروجی release نسخهٔ پولی را بسازید.

## سخت
۵. دو `flavorDimensions` بسازید: `tier` (free/paid) و `region` (iran/global). variantها را لیست کنید (`:app:tasks --all`) و ببینید چند variant می‌شود (باید ۲×۲×۲=۸ باشد با debug/release).
۶. برای `paid` یک `resValue` به نام `app_name` تعریف کنید و در `strings.xml` اصلی پیش‌فرض بگذارید — بررسی کنید کدام مقدار در کدام variant استفاده می‌شود.
