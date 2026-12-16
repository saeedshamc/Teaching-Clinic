# جلسه ۱۴۲ — JUnit، MockK و Turbine

## اهداف یادگیری

- JUnit 4 برای unit test.
- MockK برای mocking Kotlin classes.
- Turbine برای تست Flow.
- `runTest` برای coroutine test.
- ساختار `app/src/test`.

## پیش‌نیازها

- آشنایی با Kotlin و Coroutines.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```toml
junit = "4.13.2"
mockk = "1.13.13"
turbine = "1.1.0"
coroutines-test = "1.9.0"

junit = { group = "junit", name = "junit", version.ref = "junit" }
mockk = { group = "io.mockk", name = "mockk", version.ref = "mockk" }
turbine = { group = "app.cash.turbine", name = "turbine", version.ref = "turbine" }
kotlinx-coroutines-test = { group = "org.jetbrains.kotlinx", name = "kotlinx-coroutines-test", version.ref = "coroutines-test" }
```

```kotlin
testImplementation(libs.junit)
testImplementation(libs.mockk)
testImplementation(libs.turbine)
testImplementation(libs.kotlinx.coroutines.test)
```

---

## بخش ۲ — JUnit

```kotlin
class PatientServiceTest {
    private val service = PatientService()

    @Test
    fun `adultsOnly filters under 18`() {
        val adults = service.adultsOnly(samplePatients)
        assertEquals(3, adults.size)
    }

    @Test
    fun `findByName returns null for missing`() {
        assertNull(service.findByName(samplePatients, "nobody"))
    }
}
```

Backtick در نام تست — Kotlin convention برای خوانایی.

---

## بخش ۳ — MockK

```kotlin
val mockService = mockk<PatientService>()
every { mockService.adultsOnly(any()) } returns listOf(Patient("Mock", 30))

val repo = PatientRepository(mockService)
val result = repo.adults()

verify { mockService.adultsOnly(any()) }
```

MockK برای Kotlin design شده — `mockk()` به‌جای `Mockito.mock()`.

---

## بخش ۴ — Turbine

```kotlin
@Test
fun `observeAdults emits filtered list`() = runTest {
    val repo = PatientRepository(PatientService())
    repo.observeAdults().test {
        val emitted = awaitItem()
        assertTrue(emitted.all { it.age >= 18 })
        awaitComplete()
    }
}
```

Turbine برای Flow testing — `awaitItem()`، `awaitComplete()`، `expectNoEvents()`.

---

## بخش ۵ — runTest

```kotlin
@Test
fun `suspend function`() = runTest {
    val result = repo.adults() // suspend — بدون runTest کامپایل نمی‌شود
    assertEquals(3, result.size)
}
```

`runTest` virtual time را کنترل می‌کند — `delay` در test instant است.

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| `Mockito` برای Kotlin | `MockK` استفاده کنید |
| Flow را بدون Turbine تست کنید | `flow.test {}` استفاده کنید |
| `Thread.sleep` در test | `runTest` و virtual time |
| mock بدون `every` | همیشه رفتار mock را تعریف کنید |
| تست UI در unit test | `androidTest` برای UI |

---

## جمع‌بندی

در این جلسه JUnit، MockK و Turbine را یاد گرفتید.

**جلسهٔ بعد:** `21-testing-and-quality/session-143-compose-ui-tests/` — Compose UI Test
