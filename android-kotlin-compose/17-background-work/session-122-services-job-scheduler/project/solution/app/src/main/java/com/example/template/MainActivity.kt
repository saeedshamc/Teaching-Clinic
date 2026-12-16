package com.example.template

import android.app.Service
import android.content.Intent
import android.os.Bundle
import android.os.IBinder
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

// ===== Bound Service =====
class CalculatorService : Service() {
    private val binder = CalculatorBinder()

    inner class CalculatorBinder : android.os.Binder() {
        fun getService(): CalculatorService = this@CalculatorService
    }

    fun add(a: Int, b: Int): Int = a + b
    fun multiply(a: Int, b: Int): Int = a * b

    override fun onBind(intent: Intent?): IBinder = binder

    override fun onUnbind(intent: Intent?): Boolean {
        // Called when all clients unbind
        return super.onUnbind(intent)
    }
}

// ===== Started Service =====
class SimpleService : Service() {
    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        // Do work
        stopSelf()
        return START_NOT_STICKY
    }

    override fun onBind(intent: Intent?): IBinder? = null
}

// ===== JobScheduler (Legacy) =====
// JobScheduler is deprecated — use WorkManager instead
// class SyncJobService : JobService() { ... }

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("Services Overview", style = MaterialTheme.typography.headlineMedium)
                    Text("Bound Service: CalculatorService")
                    Text("Started Service: SimpleService")
                    Text("Legacy: IntentService, JobScheduler → WorkManager")
                }
            }
        }
    }
}
