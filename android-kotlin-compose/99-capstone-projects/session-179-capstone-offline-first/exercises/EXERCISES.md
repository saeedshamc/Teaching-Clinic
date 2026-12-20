# تمرین‌های جلسهٔ ۱۷۹

## آسان
۱. DataStore اضافه کنید برای ذخیرهٔ آخرین فیلتر جستجوی بیمار.
۲. `markSynced` را در UI به‌صورت badge «Synced»/«Pending» نمایش دهید.

## متوسط
۳. `SyncWorker` را طوری تغییر دهید که واقعاً به یک REST endpoint فرضی POST کند (با Retrofit).
۴. Paging 3 را برای لیست بیماران اضافه کنید.

## سخت
۵. Conflict resolution پیاده کنید: اگر patient روی سرور و محلی هر دو تغییر کرده باشد، کدام برنده است؟
۶. CI workflow اضافه کنید که Room schema export را validate کند (`exportSchema = true` + schema location).
