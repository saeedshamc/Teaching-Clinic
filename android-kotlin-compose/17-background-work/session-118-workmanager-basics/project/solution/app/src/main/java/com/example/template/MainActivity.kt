package com.example.template

import android.content.Context
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.work.Constraints
import androidx.work.CoroutineWorker
import androidx.work.Data
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.ExistingWorkPolicy
import androidx.work.NetworkType
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkInfo
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import androidx.lifecycle.LiveData
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.lifecycle.viewmodel.initializer
import androidx.lifecycle.viewmodel.viewModelFactory
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import java.util.concurrent.TimeUnit

// ===== Worker =====
class SyncWorker(
    context: Context,
    params: WorkerParameters
) : CoroutineWorker(context, params) {
    override suspend fun doWork(): Result {
        val itemId = inputData.getInt("item_id", -1)
        setProgress(Data.Builder().putInt("progress", 0).build())

        return try {
            // Simulate work
            repeat(5) { i ->
                delay(1000)
                setProgress(Data.Builder().putInt("progress", (i + 1) * 20).build())
            }

            val output = Data.Builder()
                .putString("result", "Synced item $itemId")
                .build()
            Result.success(output)
        } catch (e: Exception) {
            Result.retry()
        }
    }
}

// ===== ViewModel =====
data class WorkUiState(
    val workStatus: String = "Idle",
    val progress: Int = 0
)

class WorkViewModel(application: android.app.Application) : ViewModel() {
    private val workManager = WorkManager.getInstance(application)
    private val _uiState = MutableStateFlow(WorkUiState())
    val uiState: StateFlow<WorkUiState> = _uiState.asStateFlow()

    fun enqueueOneTimeWork() {
        val constraints = Constraints.Builder()
            .setRequiredNetworkType(NetworkType.CONNECTED)
            .build()

        val workRequest = OneTimeWorkRequestBuilder<SyncWorker>()
            .setConstraints(constraints)
            .setInputData(Data.Builder().putInt("item_id", 42).build())
            .build()

        workManager.enqueueUniqueWork(
            "sync_work",
            ExistingWorkPolicy.REPLACE,
            workRequest
        )

        observeWork(workRequest.id)
    }

    fun enqueuePeriodicWork() {
        val workRequest = PeriodicWorkRequestBuilder<SyncWorker>(15, TimeUnit.MINUTES)
            .build()

        workManager.enqueueUniquePeriodicWork(
            "periodic_sync",
            ExistingPeriodicWorkPolicy.UPDATE,
            workRequest
        )
    }

    private fun observeWork(workId: java.util.UUID) {
        viewModelScope.launch {
            workManager.getWorkInfoByIdFlow(workId).collect { workInfo ->
                workInfo?.let {
                    _uiState.value = WorkUiState(
                        workStatus = it.state.name,
                        progress = it.progress.getInt("progress", 0)
                    )
                }
            }
        }
    }
}

// ===== UI =====
@Composable
fun WorkScreen(viewModel: WorkViewModel) {
    val uiState by viewModel.uiState.collectAsState()

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("WorkManager Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Status: ${uiState.workStatus}")
        Text("Progress: ${uiState.progress}%")
        Button(onClick = { viewModel.enqueueOneTimeWork() }, modifier = Modifier.padding(vertical = 8.dp)) {
            Text("Start One-Time Work")
        }
        Button(onClick = { viewModel.enqueuePeriodicWork() }) {
            Text("Start Periodic Work")
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                WorkScreen(
                    viewModel = viewModel(factory = viewModelFactory {
                        initializer { WorkViewModel(application) }
                    })
                )
            }
        }
    }
}
