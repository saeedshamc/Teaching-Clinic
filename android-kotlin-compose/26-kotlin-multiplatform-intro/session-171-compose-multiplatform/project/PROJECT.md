# پروژه: UI Kit مشترک کلینیک

در `shared/src/commonMain` یک design system بسازید:
- `ClinicCard`, `ClinicButton`, `ClinicTextField`, `ClinicTopBar`
- یک `PatientListScreen` composable که از این کامپوننت‌ها استفاده کند
- `androidApp` و `desktopApp` هر دو آن را نمایش دهند

## معیار موفقیت
- `:shared:compileKotlinJvm` و `:androidApp:assembleDebug` موفق
- هیچ import مخصوص Android در commonMain نباشد
- README لیست کند کدام APIها expect/actual شدند
