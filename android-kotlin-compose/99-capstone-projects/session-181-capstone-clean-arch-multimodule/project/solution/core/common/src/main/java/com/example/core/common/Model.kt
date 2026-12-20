package com.example.core.common

// Domain layer — pure Kotlin, no Android dependencies
data class Patient(val id: Int, val name: String, val phone: String)

sealed interface Result<out T> {
    data class Success<T>(val data: T) : Result<T>
    data class Error(val message: String) : Result<Nothing>
}

interface PatientRepository {
    suspend fun getPatients(): Result<List<Patient>>
    suspend fun addPatient(name: String, phone: String): Result<Patient>
}
