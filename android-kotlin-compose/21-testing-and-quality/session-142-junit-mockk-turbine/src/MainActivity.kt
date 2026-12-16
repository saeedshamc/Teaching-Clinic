package com.example.template

import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow

// ===== Code under test =====

data class Patient(val name: String, val age: Int, val hasAllergy: Boolean = false)

class PatientService {
    fun adultsOnly(patients: List<Patient>): List<Patient> =
        patients.filter { it.age >= 18 }

    fun findByName(patients: List<Patient>, name: String): Patient? =
        patients.firstOrNull { it.name.equals(name, ignoreCase = true) }

    fun allergyCount(patients: List<Patient>): Int =
        patients.count { it.hasAllergy }
}

class PatientRepository(private val service: PatientService) {
    suspend fun adults(): List<Patient> = service.adultsOnly(samplePatients)

    fun observeAdults(): Flow<List<Patient>> = flow {
        emit(service.adultsOnly(samplePatients))
    }
}

val samplePatients = listOf(
    Patient("Sara", 30),
    Patient("Ali", 15),
    Patient("Reza", 45, hasAllergy = true),
    Patient("Maryam", 22, hasAllergy = true)
)

// ===== UI =====
fun main() {
    val service = PatientService()
    println("Adults: ${service.adultsOnly(samplePatients).map { it.name }}")
    println("Allergies: ${service.allergyCount(samplePatients)}")
}
