# راه‌حل تمرین‌های جلسهٔ ۱۶۷

## آسان
```java
public String getPatientById(int id) {
    return id >= 0 && id < patients.size() ? patients.get(id) : null;
}
```
```kotlin
repo.getPatientById(0)  // String! — Kotlin: String?
```

## متوسط
```java
public interface DataCallback {
    void onSuccess(String data);
    void onError(Exception e);
}
```
```kotlin
repo.fetchData(object : PatientRepository.DataCallback {
    override fun onSuccess(data: String) { }
    override fun onError(e: Exception) { }
})
```
`@JvmOverloads fun load(page: Int = 0, size: Int = 20)` → Java می‌تواند `load()` یا `load(1)` یا `load(1, 10)` صدا بزند.

## سخت
- `@Nullable` → Kotlin `String?` می‌بیند و null-check اجباری می‌شود.
```kotlin
object PatientService {
    @JvmStatic fun getInstance() = PatientService
    @JvmStatic fun fetch() = "data"
}
```
Java: `PatientService.getInstance().fetch()` یا `PatientService.fetch()` (به‌خاطر @JvmStatic).
