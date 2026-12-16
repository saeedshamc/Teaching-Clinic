package com.example.template

import app.cash.turbine.test
import io.mockk.every
import io.mockk.mockk
import io.mockk.verify
import kotlinx.coroutines.test.runTest
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class AppointmentRepositoryTest {

    private val repo = AppointmentRepository()

    @Test
    fun `today returns sorted appointments`() {
        val result = repo.today()
        assertEquals(listOf(1, 2, 3, 4), result.map { it.id })
    }

    @Test
    fun `atTime filters by hour`() {
        val morning = repo.atTime(9)
        assertEquals(1, morning.size)
        assertEquals("Sara", morning[0].patientName)
    }

    @Test
    fun `search is case insensitive`() {
        val result = repo.search("sara")
        assertEquals(1, result.size)
        assertEquals("Sara", result[0].patientName)
    }

    @Test
    fun `observeByHour emits filtered list`() = runTest {
        repo.observeByHour(10).test {
            val emitted = awaitItem()
            assertEquals(1, emitted.size)
            assertEquals("Ali", emitted[0].patientName)
            awaitComplete()
        }
    }
}

class AppointmentServiceTest {

    @Test
    fun `service uses repository`() = runTest {
        val mockRepo = mockk<AppointmentRepository>()
        every { mockRepo.today() } returns listOf(
            Appointment(99, "Test", 600)
        )

        val service = AppointmentService(mockRepo)
        val result = service.morningAppointments()

        assertEquals(1, result.size)
        assertEquals("Test", result[0].patientName)
        verify { mockRepo.today() }
    }
}
