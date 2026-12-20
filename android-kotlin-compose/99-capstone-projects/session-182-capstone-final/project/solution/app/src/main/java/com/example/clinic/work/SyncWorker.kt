package com.example.clinic.work

import android.content.Context
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters
import com.example.clinic.data.ClinicDatabase

// Simulated background sync — in production this would push/pull from a remote API
class SyncWorker(ctx: Context, params: WorkerParameters) : CoroutineWorker(ctx, params) {
    override suspend fun doWork(): Result {
        val dao = ClinicDatabase.get(applicationContext).patientDao()
        dao.markSynced(System.currentTimeMillis())
        return Result.success()
    }
}
