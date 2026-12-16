package com.example.shared

data class Patient(val id: Int, val name: String, val phone: String)

class PatientRepository {
    private val patients = mutableListOf(
        Patient(1, "علی رضایی", "09120000001"),
        Patient(2, "مریم کریمی", "09120000002")
    )
    fun all() = patients.toList()
    fun add(name: String, phone: String): Patient {
        val p = Patient(patients.size + 1, name, phone)
        patients.add(p)
        return p
    }
}
