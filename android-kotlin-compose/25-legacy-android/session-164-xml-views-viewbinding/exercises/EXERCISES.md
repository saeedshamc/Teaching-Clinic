# تمرین‌های جلسهٔ ۱۶۴

## آسان
۱. یک `ImageView` و یک `ProgressBar` به layout اضافه کنید و در Activity به‌روزشان کنید.
۲. با ViewBinding یک CheckBox اضافه کنید که متن نتیجه را بزرگ/کوچک کند.

## متوسط
۳. دو layout بسازید: `activity_main.xml` و `item_row.xml`؛ دومی را بعداً برای RecyclerView استفاده می‌کنید.
۴. وضعیت EditText را در `onSaveInstanceState`/`onRestoreInstanceState` حفظ کنید (rotation).

## سخت
۵. همان UI را با `include` tag reusable کنید — یک layout مشترک برای label+input بسازید و در دو جا include کنید.
۶. ViewBinding را در یک Fragment هم استفاده کنید و lifecycle آن را درست مدیریت کنید (`_binding = null` در `onDestroyView`).
