# پروژه: کلینیک Clean Architecture کامل

یک اپ کلینیک با این ساختار بسازید:

```text
:app                    ← navigation + DI
:core:common            ← models + use cases + Result
:core:data              ← Room + repository impl
:core:network          ← Retrofit + DTOs
:feature:patients       ← لیست بیماران
:feature:appointments   ← لیست نوبت‌ها
```

هر feature مستقل، هر لایه با interface جدا.

## معیار موفقیت
- `assembleDebug` موفق
- dependency direction مستند در README
- حداقل یک use case واقعی (نه فقط repository call)
- تست unit برای یک use case
