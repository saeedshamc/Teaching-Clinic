# پروژه: لایهٔ Repository دو زبانه

یک `PatientRepository` به Java بنویسید و یک `PatientViewModel` به Kotlin که از آن استفاده می‌کند:
- Java class: لیست بیماران + متد search
- Kotlin: ViewModel + StateFlow + Compose UI
- حداقل یک `@JvmStatic` و یک `@JvmOverloads` در Java/Kotlin boundary

## معیار موفقیت
- `assembleDebug` موفق
- Java class بدون هیچ تغییری در Kotlin compile شود
- null-safety در مرز Java/Kotlin رعایت شده باشد
