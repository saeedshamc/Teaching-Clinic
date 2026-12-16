# راه‌حل تمرین‌های جلسه ۱۴۲

## آسان

```kotlin
class PatientServiceTest {
    private val service = PatientService()

    @Test
    fun `adultsOnly filters`() {
        val adults = service.adultsOnly(samplePatients)
        assertEquals(3, adults.size)
    }
}
```

## متوسط

```kotlin
val mock = mockk<PatientService>()
every { mock.adultsOnly(any()) } returns emptyList()
```

```kotlin
repo.observeAdults().test {
    assertEquals(3, awaitItem().size)
    awaitComplete()
}
```

## سخت

```kotlin
@Test
fun `adults calls service`() = runTest {
    val mock = mockk<PatientService>()
    every { mock.adultsOnly(any()) } returns emptyList()
    PatientRepository(mock).adults()
    verify { mock.adultsOnly(any()) }
}
```
