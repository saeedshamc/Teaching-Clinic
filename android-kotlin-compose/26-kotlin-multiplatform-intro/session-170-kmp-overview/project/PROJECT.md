# پروژه: KMP Hello World چندپلتفرمه

یک پروژهٔ KMP بسازید که:
- `shared` ماژول با یک composable مشترک
- `androidApp` و `desktopApp` هر دو از آن استفاده کنند
- حداقل یک `expect`/`actual` واقعی
- یک `commonTest` که روی هر دو target pass شود

## معیار موفقیت
- `:shared:jvmTest` موفق
- `:androidApp:assembleDebug` موفق
- `:desktopApp:run` (یا compile) بدون خطا
- README توضیح دهد چه چیزی share شد و چه چیزی platform-specific ماند
