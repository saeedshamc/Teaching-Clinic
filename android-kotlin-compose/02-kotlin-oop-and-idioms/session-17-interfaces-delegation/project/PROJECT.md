# پروژه جلسه ۱۷ — سیستم Logger با Decorator

## هدف

با delegation یک Logger بسازید که پیام‌ها را لاگ و فیلتر کند.

## مراحل

1. `interface Logger { fun log(level: String, msg: String) }`
2. `ConsoleLogger` — چاپ در کنسول
3. `FileLogger` — ذخیره در لیست (شبیه‌سازی فایل)
4. `FilteringLogger(logger) : Logger by logger` — فقط ERROR را عبور دهد
5. `TimestampLogger(logger) : Logger by logger` — timestamp اضافه کند

## معیار موفقیت

Decorator pattern با delegation کار کند و لاگ‌ها درست فیلتر شوند.
