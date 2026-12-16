# پروژه: Migrate اپ کلینیک

یک اپ سه‌صفحه‌ای بسازید و فقط یکی را به Compose migrate کنید:
- صفحهٔ لیست بیماران (legacy: RecyclerView)
- صفحهٔ ثبت بیمار (legacy: فرم XML)
- صفحهٔ تنظیمات (همین Compose — از قبل)

از `ComposeView` برای میزبانی صفحهٔ Compose در Activity قدیمی استفاده کنید.

## معیار موفقیت
- هر دو UI در یک APK کار می‌کنند
- navigation بین صفحه‌ها (legacy↔compose) کار می‌کند
- README شامل چک‌لیست migration و ریسک‌های باقی‌مانده است
