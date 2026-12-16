# جلسه ۱۴۷ — پروژه تست

پروژهٔ نهایی فاز ۱۳ — ترکیب JUnit، MockK و Turbine برای تست یک repository واقعی.

## اهداف یادگیری

- تست domain logic با JUnit.
- MockK برای repository/service boundary.
- Turbine برای Flow testing.
- `runTest` برای coroutine.
- Coverage کامل برای یک class.

## پیش‌نیازها

- جلسهٔ ۱۴۶ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Domain Under Test

```kotlin
data class Appointment(val id: Int, val patientName: String, val timeMinutes: Int)

class AppointmentRepository {
    fun today(): List<Appointment>
    fun atTime(hour: Int): List<Appointment>
    fun search(query: String): List<Appointment>
    fun observeByHour(hour: Int): Flow<List<Appointment>>
}

class AppointmentService(private val repository: AppointmentRepository) {
    fun morningAppointments(): List<Appointment>
}
```

---

## بخش ۲ — Unit Test

```kotlin
@Test
fun `today returns sorted`() {
    assertEquals(listOf(1, 2, 3, 4), repo.today().map { it.id })
}
```

---

## بخش ۳ — Flow Test

```kotlin
@Test
fun `observeByHour emits filtered`() = runTest {
    repo.observeByHour(10).test {
        assertEquals("Ali", awaitItem()[0].patientName)
        awaitComplete()
    }
}
```

---

## بخش ۴ — MockK Test

```kotlin
@Test
fun `service uses repository`() = runTest {
    val mockRepo = mockk<AppointmentRepository>()
    every { mockRepo.today() } returns listOf(Appointment(99, "Test", 600))

    val result = AppointmentService(mockRepo).morningAppointments()

    assertEquals("Test", result[0].patientName)
    verify { mockRepo.today() }
}
```

---

## بخش ۵ — Coverage Checklist

| Method | تست |
|---|---|
| `today()` | sorted order |
| `atTime(hour)` | correct hour, invalid hour |
| `search(query)` | case insensitive, no match |
| `observeByHour` | emits correct list |
| `morningAppointments` | filters < 12:00 |

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| test بدون `runTest` برای suspend | `runTest` استفاده کنید |
| mock بدون `every` | رفتار mock را تعریف کنید |
| Flow بدون Turbine | `flow.test {}` استفاده کنید |
| فقط happy path | edge caseها را هم تست کنید |
| assertion ضعیف | exact value بررسی کنید |

---

## جمع‌بندی

این پروژه همهٔ تکنیک‌های unit testing را در یک domain واقعی ترکیب می‌کند — پایان فاز ۱۳.

**فاز بعدی:** `22-performance-and-optimization/` — Android Profiler، Macrobenchmark، Baseline Profile.
