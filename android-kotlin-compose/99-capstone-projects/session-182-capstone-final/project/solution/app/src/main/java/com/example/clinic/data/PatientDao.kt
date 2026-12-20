package com.example.clinic.data

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface PatientDao {
    @Query("SELECT * FROM patients ORDER BY name")
    fun observeAll(): Flow<List<Patient>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsert(patient: Patient)

    @Query("UPDATE patients SET lastSyncAt = :syncAt WHERE lastSyncAt < :syncAt")
    suspend fun markSynced(syncAt: Long)
}
