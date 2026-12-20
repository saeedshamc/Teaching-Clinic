package com.example.clinic.data

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase

@Database(entities = [Patient::class], version = 1, exportSchema = false)
abstract class ClinicDatabase : RoomDatabase() {
    abstract fun patientDao(): PatientDao

    companion object {
        @Volatile private var instance: ClinicDatabase? = null
        fun get(context: Context): ClinicDatabase =
            instance ?: synchronized(this) {
                instance ?: Room.databaseBuilder(
                    context.applicationContext,
                    ClinicDatabase::class.java, "clinic.db"
                ).build().also { instance = it }
            }
    }
}
