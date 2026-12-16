package com.example.template

import app.cash.turbine.test
import io.mockk.every
import io.mockk.mockk
import kotlinx.coroutines.test.runTest
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class PatientServiceTest {

    private val service = PatientService()

    @Test
    fun `adultsOnly filters under 18`() {
        val adults = service.adultsOnly(samplePatients)
        assertEquals(listOf("Sara", "Reza", "Maryam"), adults.map { it.name })
    }

    @Test
    fun `findByName is case insensitive`() {
        assertEquals("Sara", service.findByName(samplePatients, "sara")?.name)
        assertNull(service.findByName(samplePatients, "nobody"))
    }

    @Test
    fun `allergyCount counts flagged patients`() {
        assertEquals(2, service.allergyCount(samplePatients))
    }
}

class PatientRepositoryTest {

    @Test
    fun `adults uses service`() = runTest {
        val mockService = mockk<PatientService>()
        every { mockService.adultsOnly(any()) } returns listOf(Patient("Mock", 30))

        val repo = PatientRepository(mockService)
        val result = repo.adults()
        assertEquals(1, result.size)
        assertEquals("Mock", result[0].name)
    }

    @Test
    fun `observeAdults emits list`() = runTest {
        val repo = PatientRepository(PatientService())
        repo.observeAdults().test {
            val emitted = awaitItem()
            assertTrue(emitted.all { it.age >= 18 })
            awaitComplete()
        }
    }
}
