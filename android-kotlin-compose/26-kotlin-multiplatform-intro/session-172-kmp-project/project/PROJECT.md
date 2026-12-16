# پروژه: اپ نوبت‌دهی چندپلتفرمه

یک اپ KMP بسازید که:
- `shared` شامل modelهای `Appointment`, `Doctor`, `Patient`
- repository مشترک (initially in-memory)
- دو صفحه: لیست نوبت‌ها + ثبت نوبت جدید
- `androidApp` و `desktopApp` هر دو کامل کار کنند
- حداقل یک `expect`/`actual` برای platform-specific (مثلاً date picker یا haptics)

## معیار موفقیت
- `:shared:compileKotlinJvm`، `:shared:jvmTest`، `:androidApp:assembleDebug` موفق
- `:desktopApp:run` صفحهٔ اصلی را نشان دهد
- README مستند کند چه چیزی share و چه چیزی platform-specific است
