# پاسخ تمرین‌ها — جلسه ۱۸

## آسان
۱. هیچ — فقط برای سازماندهی layout است.
۲. چون در یک سطح URL فقط یک page.tsx مجاز است و layoutهای متفاوت لازم داریم.

## متوسط
۳. `app/(auth)/login/page.tsx` و `app/(auth)/register/page.tsx` با layout مشترک.
۴. بله — در مسیرهای مختلف داخل گروه، ولی نه در یک URL.

## سخت
۵. `app/(shop)/(electronics)/products/page.tsx` — گروه‌های تو در تو.
۶. `[id]` در URL ظاهر می‌شود و مقدار می‌گیرد؛ `(group)` نه در URL است نه مقدار.
