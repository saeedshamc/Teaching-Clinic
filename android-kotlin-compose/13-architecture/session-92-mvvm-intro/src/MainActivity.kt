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
import kotlinx.coroutines.launch

class CounterViewModel : ViewModel() {
    private val _count = MutableStateFlow(0)
    val count: StateFlow<Int> = _count.asStateFlow()

    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading.asStateFlow()

    fun increment() {
        _count.value++
    }

    fun decrement() {
        _count.value--
    }

    fun reset() {
        _count.value = 0
    }

    fun simulateLoad() {
        viewModelScope.launch {
            _isLoading.value = true
            delay(1000)
            _count.value = 42
            _isLoading.value = false
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                val viewModel: CounterViewModel = viewModel()
                val count by viewModel.count.collectAsState()
                val isLoading by viewModel.isLoading.collectAsState()

                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("MVVM Demo", style = MaterialTheme.typography.headlineMedium)
                    Text("Count: $count")
                    Text("Loading: $isLoading")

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
                        Text("Simulate Load")
                    }
                }
            }
        }
    }
}
