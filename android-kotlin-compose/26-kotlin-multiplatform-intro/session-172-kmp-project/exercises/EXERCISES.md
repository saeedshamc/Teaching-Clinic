# تمرین‌های جلسهٔ ۱۷۲

## آسان
۱. یک `searchQuery` state اضافه کنید که لیست بیماران را filter کند.
۲. `platformName()` را در UI نمایش دهید تا تفاوت Android/Desktop دیده شود.

## متوسط
۳. `PatientRepository` را به `expect class` تبدیل کنید که در Android از Room و در JVM از in-memory استفاده کند.
۴. یک `commonTest` برای `PatientRepository.add()` بنویسید که روی هر دو target pass شود.

## سخت
۵. Navigation CMP اضافه کنید: صفحهٔ لیست → صفحهٔ جزئیات بیمار با پارامتر.
۶. Ktor client مشترک برای fetch لیست بیماران از یک API آزمایشی اضافه کنید با fallback به in-memory.
