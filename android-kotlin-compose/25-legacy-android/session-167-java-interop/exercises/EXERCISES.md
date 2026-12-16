# تمرین‌های جلسهٔ ۱۶۷

## آسان
۱. یک متد `getPatientById(int id)` به `PatientRepository.java` اضافه کنید و از Kotlin صدا بزنید.
۲. `@JvmStatic` روی `formatPatient` بگذارید و مطمئن شوید Java-style call کار می‌کند.

## متوسط
۳. یک Java interface `DataCallback` با `onSuccess(String)`/`onError(Exception)` بسازید و از Kotlin با lambda استفاده کنید.
۴. `@JvmOverloads` روی یک متد Kotlin با چند default param بگذارید و از Java صدا بزنید.

## سخت
۵. یک کلاس Java با `@Nullable`/`@NonNull` (androidx.annotation) annotate کنید و در Kotlin null-safety را تست کنید.
۶. یک `object` Kotlin با `@JvmStatic` بسازید که Java class بتواند بدون instance صدا بزند — معادل الگوی `PatientRepository.getInstance()` قدیمی.
