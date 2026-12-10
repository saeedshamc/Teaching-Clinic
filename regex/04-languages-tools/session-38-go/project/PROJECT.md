# پروژهٔ جلسهٔ ۳۸ — پاک‌سازی متن در Go

## کارها

برای هر کدام معادل JS و Python بنویس و تست کن.

1. `findAll` — همهٔ واژه‌ها.
2. `doubleDigits` — دو برابر کردن رقم.
3. `bracketWords` — قلاب برای هر واژه.
4. `splitLimit` — برش با حد.
5. `engineLimits` — گزارش پشتیبانی lookahead و backreference.

## نکته‌ها

- Go از RE2 استفاده می‌کند و backtracking ندارد؛ پس lookahead و
  backreference ندارد.
- `MustCompile` برای الگوی ثابت مناسب است؛ `Compile` برای ورودی کاربر.
- `ReplaceAllStringFunc` جایگزینی محاسباتی می‌دهد.
- `SubexpIndex` شمارهٔ گروه نام‌دار را می‌دهد.
