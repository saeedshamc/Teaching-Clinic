# تمرین‌های جلسه ۹۶ — Clean Architecture روی Android

## آسان

1. **layers**: domain/data/presentation layers را در package structure اضافه کنید.
2. **interface**: `PatientRepository` interface در domain layer اضافه کنید.
3. **usecase**: use cases در domain layer اضافه کنید.

## متوسط

4. **impl**: `LocalPatientRepository` implementation در data layer اضافه کنید.
5. **uistate**: `UiState` data class در presentation layer اضافه کنید.

## سخت

6. **modular**: multi-module project با separate Gradle modules اضافه کنید.
7. **di**: Hilt dependency injection برای clean architecture اضافه کنید.
