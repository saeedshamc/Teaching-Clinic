# پروژه: لیست نوبت‌های دکتر (Legacy)

یک اپ با Fragment + RecyclerView بسازید که:
- لیست نوبت‌ها (نام بیمار، ساعت، وضعیت) نمایش دهد
- هر ردیف شامل دو TextView + یک Badge وضعیت باشد
- کلیک روی ردیف، Fragment جزئیات را باز کند
- از `ListAdapter` + `DiffUtil` استفاده شود

## معیار موفقیت
- `assembleDebug` موفق
- `_binding = null` در `onDestroyView`
- DiffUtil برای update لیست
