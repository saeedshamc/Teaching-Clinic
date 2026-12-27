# تمرین‌ها — جلسهٔ ۱

## آسان

1. `detectFeatures()` را در مرورگر اجرا کن و خروجی را در کنسول چاپ کن. GPU سیستم تو چیست؟
2. یک `isMobile()` تابع اضافه کن که بر اساس `navigator.userAgent` تشخیص دهد.
3. برای `qualityForTier` یک tier جدید `"ultra"` با pixelRatioCap=3 اضافه کن و تستش کن.

## متوسط

4. `detectFeatures()` را طوری گسترش بده که `hardwareConcurrency` (تعداد هسته‌های CPU) و `deviceMemory` را هم در report بگنجاند.
5. یک `chooseQuality()` تابع بنویس که ترکیب tier + prefers-reduced-motion را در نظر بگیرد.
6. `browser-detect.ts` را طوری تغییر بده که اگر WebGPU هست ولی WebGL2 هم هست، هر دو context را جدا probe کند.

## سخت

7. یک `BenchmarkRunner` بنویس که یک scene ساده (مثلاً ۱۰۰۰ cube چرخان) را رندر کند و FPS متوسط را اندازه بگیرد، سپس tier را بر اساس نتیجهٔ واقعی انتخاب کند.
8. یک صفحهٔ HTML demo بساز که گزارش detection را به صورت table نمایش دهد و دکمهٔ «تست FPS» داشته باشد.
9. برای `isSoftwareRenderer` یک scoring system بنویس که به جای boolean، confidence score (0-1) برگرداند و ambiguous caseها را مدیریت کند.
