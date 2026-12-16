# تمرین‌های جلسهٔ ۱۶۹

## آسان
۱. صفحهٔ `LegacyPatientActivity` را در `AndroidManifest` به‌عنوان launcher activity دوم ثبت کنید تا کاربر بتواند هر دو UI را ببیند.
۲. یک دکمه در Compose screen اضافه کنید که `LegacyPatientActivity` را با Intent باز کند (bridge بین دو 세계).

## متوسط
۳. `patient` list را از `LegacyPatientActivity` به یک `ViewModel` مشترک منتقل کنید تا هر دو UI از همان data بخورند.
۴. `rememberSaveable` را روی `name` و `error` پیاده کنید تا rotation مقدار را حفظ کند.

## سخت
۵. یک صفحهٔ سوم بسازید که از `ComposeView` داخل `LegacyPatientActivity` استفاده کند — یعنی UI جدید داخل shell قدیمی.
۶. یک جدول کامل «هر component قدیمی → معادل Compose» برای ۲۰ کامپوننت رایج بنویسید (EditText→OutlinedTextField، ListView→LazyColumn، ...).
