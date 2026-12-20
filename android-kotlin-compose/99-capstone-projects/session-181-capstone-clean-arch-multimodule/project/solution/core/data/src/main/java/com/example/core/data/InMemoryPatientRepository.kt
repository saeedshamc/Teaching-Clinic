package com.example.core.data

import com.example.core.common.Patient
import com.example.core.common.PatientRepository
import com.example.core.common.Result
import kotlinx.coroutines.delay

// Data layer — implements domain interface; swap for Room/remote later
class InMemoryPatientRepository : PatientRepository {
    private val patients = mutableListOf(
        Patient(1, "علی رضایی", "0912"),
        Patient(2, "مریم کریمی", "0935")
    )

    override suspend fun getPatients(): Result<List<Patient>> {
        delay(300) // simulate network
        return Result.Success(patients.toList())
    }

    override suspend fun addPatient(name: String, phone: String): Result<Patient> {
        val p = Patient(patients.size + 1, name, phone)
        patients.add(p)
        return Result.Success(p)
    }
}
