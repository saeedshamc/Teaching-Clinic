package com.example.clinic.data

import android.content.Context
import kotlinx.coroutines.flow.Flow

// Offline-first: UI reads Room Flow; writes go local first, sync is deferred to WorkManager
class PatientRepository(context: Context) {
    private val dao = ClinicDatabase.get(context).patientDao()

    val patients: Flow<List<Patient>> = dao.observeAll()

    suspend fun add(name: String, phone: String) {
        dao.upsert(Patient(name = name, phone = phone))
    }

    suspend fun markSynced() = dao.markSynced(System.currentTimeMillis())
}
