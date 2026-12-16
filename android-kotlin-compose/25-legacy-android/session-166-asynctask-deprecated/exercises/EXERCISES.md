# تمرین‌های جلسهٔ ۱۶۶

## آسان
۱. کد `AsyncTask` معادل session را به `ExecutorService` + `Handler` تبدیل کنید (بدون coroutine).
۲. یک `Thread` ساده برای download شبیه‌سازی‌شده بنویسید و `runOnUiThread` برای update UI استفاده کنید.

## متوسط
۳. همان کار را با `lifecycleScope.launch(Dispatchers.IO)` + `withContext(Dispatchers.Main)` بازنویسی کنید.
۴. `startActivityForResult` قدیمی را به `ActivityResultContracts.StartActivityForResult` migrate کنید.

## سخت
۵. یک لیست از ۱۰ API deprecated رایج Android را پیدا کنید (از lint report) و برای هرکدام جایگزین مدرن بنویسید.
۶. `AsyncTask` را طوری پیاده کنید که مشکل leak آن را نشان دهد (بدون rotate) و سپس با `lifecycleScope` حلش کنید.
