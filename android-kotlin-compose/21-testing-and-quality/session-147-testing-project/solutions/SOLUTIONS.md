# راه‌حل تمرین‌های جلسه ۱۴۷

## آسان

```kotlin
@Test
fun `today returns sorted`() {
    assertEquals(listOf(1, 2, 3, 4), repo.today().map { it.id })
}

@Test
fun `atTime filters`() {
    assertEquals(1, repo.atTime(9).size)
}
```

## متوسط

```kotlin
repo.observeByHour(10).test {
    assertEquals("Ali", awaitItem()[0].patientName)
    awaitComplete()
}
```

```kotlin
val mockRepo = mockk<AppointmentRepository>()
every { mockRepo.today() } returns listOf(Appointment(99, "Test", 600))
AppointmentService(mockRepo).morningAppointments()
verify { mockRepo.today() }
```

## سخت

```kotlin
@Test
fun `atTime with invalid hour returns empty`() {
    assertTrue(repo.atTime(25).isEmpty())
}

@Test
fun `search with empty query`() {
    // decide: empty query returns all or none — test your choice
}
```
