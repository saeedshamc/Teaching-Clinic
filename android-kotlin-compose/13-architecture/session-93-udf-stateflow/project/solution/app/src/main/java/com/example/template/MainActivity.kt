package com.example.template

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
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class CounterUiState(
    val count: Int = 0,
    val isLoading: Boolean = false,
    val error: String? = null,
    val lastAction: String = "None"
)

class CounterViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(CounterUiState())
    val uiState: StateFlow<CounterUiState> = _uiState.asStateFlow()

    fun increment() {
        _uiState.update { it.copy(count = it.count + 1, lastAction = "Increment") }
    }

    fun decrement() {
        _uiState.update { it.copy(count = it.count - 1, lastAction = "Decrement") }
    }

    fun reset() {
        _uiState.update { CounterUiState(lastAction = "Reset") }
    }

    fun simulateLoad() {
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true, error = null) }
            delay(1000)
            _uiState.update {
                it.copy(
                    count = 42,
                    isLoading = false,
                    lastAction = "Loaded"
                )
            }
        }
    }

    fun simulateError() {
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true, error = null) }
            delay(500)
            _uiState.update {
                it.copy(
                    isLoading = false,
                    error = "Failed to load data",
                    lastAction = "Error"
                )
            }
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                val viewModel: CounterViewModel = viewModel()
                val uiState by viewModel.uiState.collectAsState()

                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("UDF Demo", style = MaterialTheme.typography.headlineMedium)
                    Text("Count: ${uiState.count}")
                    Text("Loading: ${uiState.isLoading}")
                    Text("Error: ${uiState.error ?: "None"}")
                    Text("Last action: ${uiState.lastAction}")

                    Button(onClick = { viewModel.increment() }, modifier = Modifier.padding(top = 16.dp)) {
                        Text("Increment")
                    }
                    Button(onClick = { viewModel.decrement() }) {
                        Text("Decrement")
                    }
                    Button(onClick = { viewModel.reset() }) {
                        Text("Reset")
                    }
                    Button(onClick = { viewModel.simulateLoad() }) {
                        Text("Load")
                    }
                    Button(onClick = { viewModel.simulateError() }) {
                        Text("Error")
                    }
                }
            }
        }
    }
}
