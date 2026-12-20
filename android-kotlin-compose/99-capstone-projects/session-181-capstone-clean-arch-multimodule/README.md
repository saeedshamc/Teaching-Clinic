# جلسهٔ ۱۸۱ — پروژهٔ نهایی ۳: Multi-Module Clean Architecture

## اهداف یادگیری
- Clean Architecture در پروژهٔ واقعی multi-module
- جداسازی لایه‌ها: domain (common) → data → feature → app
- dependency rules و convention plugins
- manual DI با ViewModelProvider.Factory

## پیش‌نیازها
- Modularization (جلسهٔ ۹۸)
- Convention plugins (جلسهٔ ۱۶۲)
- Repository pattern و UseCase

## مدت پیشنهادی: ۱۸۰ دقیقه

## معماری

```text
:app                    ← فقط wiring: MainActivity + DI factory
:feature:patients       ← UI + ViewModel (Presentation)
:core:data              ← Repository implementation (Data)
:core:common            ← Models, interfaces, Result (Domain)
```

### Dependency direction (فقط یک‌طرفه)

```text
app → feature → data → common
```

`common` هیچ وابستگی‌ای به Android یا لایه‌های دیگر ندارد — pure Kotlin.

## اجزا

**core/common** — domain:
```kotlin
data class Patient(val id: Int, val name: String, val phone: String)
sealed interface Result<out T> { Success, Error }
interface PatientRepository { suspend fun getPatients(): Result<...> }
```

**core/data** — data:
```kotlin
class InMemoryPatientRepository : PatientRepository { ... }
// در production: Room/Retrofit پیاده‌سازی می‌شود
```

**feature/patients** — presentation:
```kotlin
class PatientViewModel(private val repo: PatientRepository) : ViewModel() {
    val uiState: StateFlow<PatientUiState>
}
```

**app** — wiring:
```kotlin
class PatientViewModelFactory : ViewModelProvider.Factory {
    override fun <T : ViewModel> create(...): T =
        PatientViewModel(InMemoryPatientRepository()) as T
}
```

## چرا این ساختار؟

- **قابل تست**: `PatientViewModel` با fake repository تست می‌شود — بدون Android
- **قابل تعویض**: `InMemoryPatientRepository` → `RoomPatientRepository` بدون تغییر UI
- **تیم‌ها**: هر لایه توسط تیم جدا — interfaceها قراردادند
- **compile time**: تغییر در common همه را rebuild می‌کند ولی تغییر در feature فقط آن را

## چک‌لیست

- [x] ۴ ماژول با convention plugins
- [x] dependency direction درست
- [x] `Result` sealed برای error handling
- [x] ViewModel با StateFlow + UiState
- [x] `assembleDebug` موفق (تأییدشده)

## گسترش‌های پیشنهادی

- Hilt برای DI خودکار به‌جای manual factory
- UseCase classes (`GetPatientsUseCase`, `AddPatientUseCase`)
- Room در `core:data` برای persistence واقعی
- Navigation بین featureها در `:app`

**جلسهٔ بعدی:** session-182 — پروژهٔ نهایی ترکیبی (capstone)
