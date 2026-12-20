# تمرین‌های جلسهٔ ۱۸۱

## آسان
۱. `GetPatientsUseCase` و `AddPatientUseCase` در `core:common` بسازید و ViewModel از آن‌ها استفاده کند.
۲. `PatientUiState` را sealed interface کنید: `Loading`, `Success`, `Error`.

## متوسط
۳. `RoomPatientRepository` در `core:data` اضافه کنید که از Room استفاده کند (با KSP).
۴. Navigation Compose بین دو feature (`patients` و `appointments`) در `:app` اضافه کنید.

## سخت
۵. Hilt را برای DI راه‌اندازی کنید و `PatientViewModelFactory` را حذف کنید.
۶. `core:common` را به Kotlin Multiplatform تبدیل کنید تا منطق روی Desktop هم کار کند.
