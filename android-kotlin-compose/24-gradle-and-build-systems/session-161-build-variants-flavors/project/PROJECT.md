# پروژه: اپ چندنسخه‌ای

یک اپ ساده بسازید که با دو flavor (`free`/`paid`) و دو build type کار کند:
- free: حداکثر ۵ آیتم نمایش داده شود، دکمهٔ «ارتقا» نمایش داده شود
- paid: همهٔ آیتم‌ها + بدون دکمهٔ ارتقا
- `BuildConfig.IS_PREMIUM` و یک `FlavorConfig` در source set هر flavor استفاده شود

## معیار موفقیت
- `./gradlew :app:assembleFreeDebug` و `:app:assemblePaidDebug` هر دو موفق
- در UI، تفاوت رفتار دو نسخه قابل مشاهده باشد
