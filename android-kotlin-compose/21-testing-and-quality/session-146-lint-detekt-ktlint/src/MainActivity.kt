package com.example.template

// Sample class used in the lint/detekt/ktlint session.
// Run `./gradlew detekt` and `./gradlew lint` to see findings.
class PatientManager {

    private val patients = mutableListOf<String>()

    fun add(name: String) {
        patients.add(name)
    }

    fun getAll(): List<String> = patients

    // Intentionally simple — detekt may flag missing KDoc on public API
    fun find(name: String): String? = patients.firstOrNull { it.equals(name, ignoreCase = true) }
}
