package com.example.template

import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

// Screen used for macrobenchmark — scroll a long list.
// The benchmark measures cold start and scroll performance.
data class BenchmarkItem(val id: Int, val title: String)

@Composable
fun BenchmarkListScreen() {
    val items = (1..500).map { BenchmarkItem(it, "Item $it") }
    LazyColumn(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        items(items, key = { it.id }) { item ->
            Text(item.title, modifier = Modifier.padding(vertical = 4.dp))
        }
    }
}
