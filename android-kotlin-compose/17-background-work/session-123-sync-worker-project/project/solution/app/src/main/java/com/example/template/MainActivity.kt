package com.example.template

import android.content.Context
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.lifecycle.viewmodel.initializer
import androidx.lifecycle.viewmodel.viewModelFactory
import androidx.work.Constraints
import androidx.work.CoroutineWorker
import androidx.work.Data
import androidx.work.ExistingWorkPolicy
import androidx.work.NetworkType
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.WorkInfo
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import androidx.work.workDataOf
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

// ===== Sync Worker =====
class SyncWorker(
    context: Context,
    params: WorkerParameters
) : CoroutineWorker(context, params) {
    override suspend fun doWork(): Result {
        val syncType = inputData.getString("sync_type") ?: "full"
        setProgress(workDataOf("progress" to 0, "status" to "Starting..."))

        return try {
            repeat(10) { i ->
                delay(500)
                setProgress(workDataOf(
                    "progress" to (i + 1) * 10,
                    "status" to "Syncing... ${(i + 1) * 10}%"
                ))
            }

            val output = workDataOf(
                "progress" to 100,
                "status" to "Sync complete!",
                "sync_type" to syncType,
                "items_synced" to 42
            )
            Result.success(output)
        } catch (e: Exception) {
            if (runAttemptCount < 3) {
                Result.retry()
            } else {
                Result.failure(workDataOf("error" to e.message))
            }
        }
    }
}

// ===== ViewModel =====
data class SyncUiState(
    val workStatus: String = "Idle",
    val progress: Int = 0,
    val isRunning: Boolean = false,
    val lastResult: String = ""
)

class SyncViewModel(application: android.app.Application) : ViewModel() {
    private val workManager = WorkManager.getInstance(application)
    private val _uiState = MutableStateFlow(SyncUiState())
    val uiState: StateFlow<SyncUiState> = _uiState.asStateFlow()

    fun startSync(syncType: String = "full") {
        val constraints = Constraints.Builder()
            .setRequiredNetworkType(NetworkType.CONNECTED)
            .setRequiresBatteryNotLow(true)
            .build()

        val workRequest = OneTimeWorkRequestBuilder<SyncWorker>()
            .setConstraints(constraints)
            .setInputData(workDataOf("sync_type" to syncType))
            .build()

        workManager.enqueueUniqueWork(
            "sync_$syncType",
            ExistingWorkPolicy.REPLACE,
            workRequest
        )

        observeWork(workRequest.id)
    }

    private fun observeWork(workId: java.util.UUID) {
        viewModelScope.launch {
            workManager.getWorkInfoByIdFlow(workId).collect { workInfo ->
                workInfo?.let {
                    when (it.state) {
                        WorkInfo.State.ENQUEUED -> {
                            _uiState.value = SyncUiState(workStatus = "Queued", isRunning = false)
                        }
                        WorkInfo.State.RUNNING -> {
                            _uiState.value = SyncUiState(
                                workStatus = "Running",
                                progress = it.progress.getInt("progress", 0),
                                isRunning = true
                            )
                        }
                        WorkInfo.State.SUCCEEDED -> {
                            val items = it.outputData.getInt("items_synced", 0)
                            _uiState.value = SyncUiState(
                                workStatus = "Success",
                                progress = 100,
                                isRunning = false,
                                lastResult = "Synced $items items"
                            )
                        }
                        WorkInfo.State.FAILED -> {
                            _uiState.value = SyncUiState(
                                workStatus = "Failed",
                                isRunning = false,
                                lastResult = "Sync failed"
                            )
                        }
                        else -> { }
                    }
                }
            }
        }
    }
}

// ===== UI =====
@Composable
fun SyncCard(uiState: SyncUiState) {
    Card(modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text("Sync Status", style = MaterialTheme.typography.titleMedium)
            Text(uiState.workStatus, style = MaterialTheme.typography.bodyLarge)
            if (uiState.isRunning) {
                LinearProgressIndicator(
                    progress = { uiState.progress / 100f },
                    modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp)
                )
                Text("${uiState.progress}%")
            }
            if (uiState.lastResult.isNotEmpty()) {
                Text(uiState.lastResult, style = MaterialTheme.typography.bodySmall)
            }
        }
    }
}

@Composable
fun SyncScreen(viewModel: SyncViewModel) {
    val uiState by viewModel.uiState.collectAsState()

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Sync Worker Project", style = MaterialTheme.typography.headlineMedium)

        SyncCard(uiState)

        Row(modifier = Modifier.padding(vertical = 8.dp)) {
            Button(onClick = { viewModel.startSync("full") }, modifier = Modifier.padding(end = 8.dp)) {
                Text("Full Sync")
            }
            Button(onClick = { viewModel.startSync("incremental") }) {
                Text("Incremental")
            }
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                SyncScreen(
                    viewModel = viewModel(factory = viewModelFactory {
                        initializer { SyncViewModel(application) }
                    })
                )
            }
        }
    }
}
