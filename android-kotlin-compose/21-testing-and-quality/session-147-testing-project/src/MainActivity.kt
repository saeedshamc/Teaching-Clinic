package com.example.template

import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow

// ===== Domain code under test =====

data class Appointment(val id: Int, val patientName: String, val timeMinutes: Int)

class AppointmentRepository {
    private val appointments = mutableListOf(
        Appointment(1, "Sara", 540),   // 09:00
        Appointment(2, "Ali", 630),    // 10:30
        Appointment(3, "Reza", 720),   // 12:00
        Appointment(4, "Maryam", 900)  // 15:00
    )

    fun today(): List<Appointment> = appointments.sortedBy { it.timeMinutes }

    fun atTime(hour: Int): List<Appointment> =
        appointments.filter { it.timeMinutes / 60 == hour }

    fun search(query: String): List<Appointment> =
        appointments.filter { it.patientName.contains(query, ignoreCase = true) }

    fun observeByHour(hour: Int): Flow<List<Appointment>> = flow {
        emit(atTime(hour))
    }
}

class AppointmentService(private val repository: AppointmentRepository) {
    fun morningAppointments(): List<Appointment> =
        repository.today().filter { it.timeMinutes < 720 }
}
