package com.example.template

// Sample code that R8/ProGuard may shrink or obfuscate.
// Keep rules are needed for:
//  - reflection (serialization, DI)
//  - JNI/native methods
//  - framework callbacks invoked by name

class PatientModel(val id: Int, val name: String)

class PatientSerializer {
    fun serialize(patient: PatientModel): String =
        """{"id":${patient.id},"name":"${patient.name}"}"""

    fun deserialize(json: String): PatientModel? {
        // Simplified parsing — real code would use kotlinx.serialization
        val idMatch = Regex(""""id":(\d+)""").find(json) ?: return null
        val nameMatch = Regex(""""name":"([^"]+)"""").find(json) ?: return null
        return PatientModel(idMatch.groupValues[1].toInt(), nameMatch.groupValues[1])
    }
}
