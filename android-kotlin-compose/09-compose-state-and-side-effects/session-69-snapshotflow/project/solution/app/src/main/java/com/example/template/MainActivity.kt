package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.snapshotFlow
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.flow.debounce

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                SnapshotFlowDemo()
            }
        }
    }
}

@Composable
fun SnapshotFlowDemo() {
    var searchQuery by remember { mutableStateOf("") }
    var debouncedQuery by remember { mutableStateOf("") }
    var searchCount by remember { mutableStateOf(0) }

    // snapshotFlow — وقتی searchQuery تغییر کند emit می‌کند
    LaunchedEffect(Unit) {
        snapshotFlow { searchQuery }
            .debounce(500)   // 500ms صبر — کاربر تایپ را تمام کند
            .collectLatest { query ->
                debouncedQuery = query
                searchCount++
            }
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("snapshotFlow Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Search query: $searchQuery")
        Text("Debounced: $debouncedQuery")
        Text("Search count: $searchCount")

        OutlinedTextField(
            value = searchQuery,
            onValueChange = { searchQuery = it },
            label = { Text("Search") },
            modifier = Modifier.padding(top = 16.dp)
        )
    }
}
