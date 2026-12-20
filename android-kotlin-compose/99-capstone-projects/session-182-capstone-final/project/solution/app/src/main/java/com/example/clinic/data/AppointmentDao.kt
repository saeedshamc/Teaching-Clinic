package com.example.clinic.data

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface AppointmentDao {
    @Query("SELECT * FROM appointments ORDER BY date, time")
    fun observeAll(): Flow<List<Appointment>>

    @Insert
    suspend fun insert(appointment: Appointment)
}
